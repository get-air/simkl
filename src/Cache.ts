import { Effect, Either, Option, Schema } from "effect"
import type { CacheStore as SharedCacheStore } from "@get-air/cache"
import type { SimklFetch } from "./Client.js"

const CachedResponse = Schema.Struct({
  version: Schema.Literal(1),
  expiresAt: Schema.Number,
  status: Schema.Number,
  statusText: Schema.String,
  headers: Schema.Array(Schema.Tuple(Schema.String, Schema.String)),
  body: Schema.String,
})
type CachedResponse = typeof CachedResponse.Type

export interface SimklCacheStore {
  readonly get: (key: string) => Promise<unknown>
  readonly set: (key: string, value: unknown) => Promise<void>
  readonly delete: (key: string) => Promise<boolean>
  readonly clear: () => Promise<void>
  readonly save: () => Promise<void>
}

export class SimklCacheOperationError extends Schema.TaggedError<SimklCacheOperationError>()(
  "SimklCacheOperationError",
  {
    operation: Schema.Literal("read", "write", "delete", "clear", "save"),
    message: Schema.String,
  },
) {}

export interface SimklCacheControl {
  readonly clear: () => Effect.Effect<void, SimklCacheOperationError>
  readonly save: () => Effect.Effect<void, SimklCacheOperationError>
}

export class SimklPersistentCache implements SimklCacheControl {
  constructor(readonly store: SimklCacheStore) {}

  readonly clear = Effect.fn("SimklPersistentCache.clear")(() =>
    Effect.tryPromise({
      try: () => this.store.clear(),
      catch: (cause) =>
        new SimklCacheOperationError({
          operation: "clear",
          message: cause instanceof Error ? cause.message : String(cause),
        }),
    }),
  )

  readonly save = Effect.fn("SimklPersistentCache.save")(() =>
    Effect.tryPromise({
      try: () => this.store.save(),
      catch: (cause) =>
        new SimklCacheOperationError({
          operation: "save",
          message: cause instanceof Error ? cause.message : String(cause),
        }),
    }),
  )
}

export interface SimklFetchCacheOptions {
  readonly defaultTtlMs?: number
  readonly maxEntryCharacters?: number
  readonly shouldCache?: (request: Request, response: Option.Option<Response>) => boolean
  readonly onCacheError?: (error: SimklCacheOperationError) => void
}

export type SimklSharedCacheStore = SharedCacheStore

const sharedStoreAdapter = (store: SharedCacheStore): SimklCacheStore => ({
  get: async (key) => {
    const entry = await store.get(key)
    return entry === undefined ? undefined : JSON.parse(entry.value) as unknown
  },
  set: async (key, value) => {
    const expiresAtMillis = typeof value === "object" && value !== null &&
        "expiresAt" in value && typeof value.expiresAt === "number"
      ? value.expiresAt
      : undefined
    await store.set(key, {
      value: JSON.stringify(value),
      ...(expiresAtMillis === undefined ? {} : { expiresAtMillis }),
    })
  },
  delete: async (key) => {
    await store.remove(key)
    return true
  },
  clear: async () => undefined,
  save: async () => undefined,
})

const PUBLIC_API_PATHS = [
  "/anime",
  "/changes",
  "/movies",
  "/redirect",
  "/search",
  "/tv",
  "/users/recently-watched-background",
] as const

export const defaultSimklCachePolicy = (
  request: Request,
  response: Option.Option<Response>,
): boolean => {
  if (request.method !== "GET" || request.cache === "no-store") {
    return false
  }

  const url = new URL(request.url)
  const isPublic =
    url.origin === "https://data.simkl.in" ||
    (url.origin === "https://api.simkl.com" &&
      PUBLIC_API_PATHS.some(
        (path) => url.pathname === path || url.pathname.startsWith(`${path}/`),
      ))

  if (!isPublic) {
    return false
  }

  return Option.match(response, {
    onNone: () => true,
    onSome: (value) => {
      const cacheControl = value.headers.get("cache-control")?.toLowerCase() ?? ""
      return (
        value.status >= 200 &&
        value.status < 400 &&
        value.status !== 304 &&
        !cacheControl.includes("no-store") &&
        !cacheControl.includes("no-cache") &&
        !cacheControl.includes("private") &&
        value.headers.get("vary") !== "*"
      )
    },
  })
}

const base64Url = (bytes: Uint8Array): string => {
  let binary = ""
  for (const byte of bytes) {
    binary += String.fromCharCode(byte)
  }
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "")
}

const cacheKey = async (request: Request): Promise<string> => {
  const identity = [request.method, request.url, request.headers.get("accept") ?? ""].join("\n")
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(identity),
  )
  return `@get-air/simkl/http/v1/${base64Url(new Uint8Array(digest))}`
}

const cacheTtlMs = (response: Response, defaultTtlMs: number): number => {
  const cacheControl = response.headers.get("cache-control") ?? ""
  const maxAge = /(?:^|,)\s*(?:s-maxage|max-age)=(\d+)/iu.exec(cacheControl)
  if (maxAge?.[1] !== undefined) {
    return Number(maxAge[1]) * 1_000
  }

  const expires = response.headers.get("expires")
  if (expires !== null) {
    const expiresAt = Date.parse(expires)
    if (Number.isFinite(expiresAt)) {
      return Math.max(0, expiresAt - Date.now())
    }
  }

  return defaultTtlMs
}

const responseFromCache = (entry: CachedResponse): Response => {
  const headers = new Headers()
  for (const [name, value] of entry.headers) {
    headers.append(name, value)
  }
  const response = new Response(entry.status === 204 ? null : entry.body, {
    status: entry.status,
    statusText: entry.statusText,
    headers,
  })
  response.headers.set("x-get-air-cache", "hit")
  return response
}

const cacheError = (
  operation: SimklCacheOperationError["operation"],
  cause: unknown,
): SimklCacheOperationError =>
  new SimklCacheOperationError({
    operation,
    message: cause instanceof Error ? cause.message : String(cause),
  })

/**
 * Wraps any Fetch-compatible transport with a best-effort persistent cache.
 * Cache failures never prevent the network request; use `onCacheError` for telemetry.
 */
export const makeCachedFetch = (
  network: SimklFetch,
  inputStore: SimklCacheStore | SharedCacheStore,
  options: SimklFetchCacheOptions = {},
): SimklFetch => {
  const store = "remove" in inputStore ? sharedStoreAdapter(inputStore) : inputStore
  const defaultTtlMs = options.defaultTtlMs ?? 15 * 60 * 1_000
  const maxEntryCharacters = options.maxEntryCharacters ?? 5_000_000
  const shouldCache = options.shouldCache ?? defaultSimklCachePolicy
  const inFlight = new Map<string, Promise<Response>>()

  const report = (error: SimklCacheOperationError): void => {
    options.onCacheError?.(error)
  }

  return async (request) => {
    if (!shouldCache(request, Option.none())) {
      return network(request)
    }

    const key = await cacheKey(request)
    const bypassRead = request.cache === "reload" || request.cache === "no-cache"

    if (!bypassRead) {
      try {
        const stored = await store.get(key)
        const decoded = Schema.decodeUnknownEither(CachedResponse)(stored)
        const cached = Either.match(decoded, {
          onLeft: () => Option.none<CachedResponse>(),
          onRight: Option.some,
        })

        if (Option.isSome(cached)) {
          if (cached.value.expiresAt > Date.now()) {
            return responseFromCache(cached.value)
          }
          await store.delete(key)
        }
      } catch (cause) {
        report(cacheError("read", cause))
      }
    }

    const pending = inFlight.get(key)
    if (pending !== undefined) {
      return (await pending).clone()
    }

    const operation = network(request).then(async (response) => {
      if (shouldCache(request, Option.some(response))) {
        try {
          const body = await response.clone().text()
          if (body.length <= maxEntryCharacters) {
            await store.set(key, {
              version: 1,
              expiresAt: Date.now() + cacheTtlMs(response, defaultTtlMs),
              status: response.status,
              statusText: response.statusText,
              headers: [...response.headers.entries()],
              body,
            } satisfies CachedResponse)
          }
        } catch (cause) {
          report(cacheError("write", cause))
        }
      }
      return response
    })

    inFlight.set(key, operation)
    try {
      return (await operation).clone()
    } finally {
      inFlight.delete(key)
    }
  }
}

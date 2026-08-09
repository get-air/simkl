import type { ClientOptions } from "@tauri-apps/plugin-http"
import { load } from "@tauri-apps/plugin-store"
import { TauriHttpTransport } from "@get-air/http/tauri"
import { Effect, Option, Schema } from "effect"
import {
  Simkl,
  makeSimklClient,
  type SimklClientConfigInput,
  type SimklFetch,
} from "./Client.js"
import {
  makeCachedFetch,
  SimklPersistentCache,
  type SimklCacheStore,
  type SimklFetchCacheOptions,
} from "./Cache.js"

export class SimklTauriInitializationError extends Schema.TaggedError<SimklTauriInitializationError>()(
  "SimklTauriInitializationError",
  {
    message: Schema.String,
    storePath: Schema.String,
  },
) {}

export interface TauriSimklCacheOptions extends SimklFetchCacheOptions {
  readonly storePath?: string
  readonly autoSave?: boolean | number
}

export interface TauriSimklOptions {
  readonly http?: ClientOptions
  /** `true` enables the safe default persistent cache; an object customizes it. */
  readonly cache?: boolean | TauriSimklCacheOptions
}

export interface TauriSimklTransport {
  readonly fetch: SimklFetch
  readonly cache: Option.Option<SimklPersistentCache>
}

/** Direct Tauri HTTP transport without caching. */
export const tauriFetch: SimklFetch = new TauriHttpTransport().fetch

export const makeTauriTransport = Effect.fn("SimklTauri.makeTransport")(function* (
  options: TauriSimklOptions = {},
): Effect.fn.Return<TauriSimklTransport, SimklTauriInitializationError> {
  const network: SimklFetch = new TauriHttpTransport(options.http).fetch
  const cacheOptions = typeof options.cache === "object" ? options.cache : {}

  if (options.cache !== true && typeof options.cache !== "object") {
    return { fetch: network, cache: Option.none() }
  }

  const storePath = cacheOptions.storePath ?? "simkl-http-cache.json"
  const store = yield* Effect.tryPromise({
    try: () => load(storePath, { autoSave: cacheOptions.autoSave ?? 100 }),
    catch: (cause) =>
      new SimklTauriInitializationError({
        message: cause instanceof Error ? cause.message : String(cause),
        storePath,
      }),
  })
  const cacheStore: SimklCacheStore = {
    get: (key) => store.get(key),
    set: (key, value) => store.set(key, value),
    delete: (key) => store.delete(key),
    clear: () => store.clear(),
    save: () => store.save(),
  }
  const cache = new SimklPersistentCache(cacheStore)

  return {
    fetch: makeCachedFetch(network, cacheStore, cacheOptions),
    cache: Option.some(cache),
  }
})

/**
 * Builds the object-oriented Simkl client on Tauri's Rust-backed HTTP transport.
 * Persistent caching is opt-in with `{ cache: true }` or cache options.
 */
export const makeTauriSimkl = Effect.fn("SimklTauri.make")(function* (
  config: SimklClientConfigInput,
  options: TauriSimklOptions = {},
) {
  const transport = yield* makeTauriTransport(options)
  const service = yield* makeSimklClient({ ...config, fetch: transport.fetch })
  return Simkl.fromClient(service, transport.cache)
})

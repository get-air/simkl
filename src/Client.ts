import createClient, { type Client } from "openapi-fetch"
import type { CacheStore } from "@get-air/cache"
import type { HttpTransport, HttpTransportFunction } from "@get-air/http"
import { Config, Effect, Layer, Option, Redacted, Schema } from "effect"
import {
  makeCachedFetch,
  type SimklCacheControl,
  type SimklFetchCacheOptions,
} from "./Cache.js"
import type { SimklEndpoints } from "./Endpoints.js"
import {
  SimklClientIdRejectedError,
  type SimklClientError,
  SimklConflictError,
  SimklConfigurationError,
  SimklForbiddenError,
  SimklInvalidRequestError,
  SimklNotFoundError,
  SimklRateLimitExceededError,
  SimklBadGatewayError,
  SimklServerError,
  SimklServiceUnavailableError,
  SimklTransportError,
  SimklUnauthorizedError,
  SimklUnexpectedResponseError,
} from "./Errors.js"
import {
  makeRedirectResponse,
  makeResponse,
  readRateLimit,
  type SimklRedirectResponse,
  type SimklResponse,
} from "./Response.js"
import type {
  SimklEndpoint,
  SimklFetchResponse,
  SimklInitTuple,
  SimklMethod,
  SimklPath,
  SimklPaths,
  SimklRequestOptions,
  SimklRequestMethod,
  SimklSuccessData,
} from "./Types.js"

const API_URL = "https://api.simkl.com"
const AUTH_URL = "https://simkl.com"
const DATA_URL = "https://data.simkl.in"

export const SimklClientId = Schema.NonEmptyString.pipe(Schema.brand("@get-air/simkl/ClientId"))
export type SimklClientId = typeof SimklClientId.Type

export const SimklAppName = Schema.NonEmptyString.pipe(
  Schema.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  Schema.brand("@get-air/simkl/AppName"),
)
export type SimklAppName = typeof SimklAppName.Type

export const SimklAppVersion = Schema.NonEmptyString.pipe(Schema.brand("@get-air/simkl/AppVersion"))
export type SimklAppVersion = typeof SimklAppVersion.Type

const CoreConfig = Schema.Struct({
  clientId: SimklClientId,
  appName: SimklAppName,
  appVersion: SimklAppVersion,
})

export type SimklFetch = HttpTransportFunction

export interface SimklClientConfigInput {
  readonly clientId: string
  readonly appName: string
  readonly appVersion: string
  readonly accessToken?: Redacted.Redacted<string>
  readonly fetch?: SimklFetch
  readonly transport?: HttpTransport
  readonly cache?: CacheStore
  readonly cacheOptions?: SimklFetchCacheOptions
  readonly apiUrl?: string
  readonly authUrl?: string
  readonly dataUrl?: string
}

interface SimklClientConfig {
  readonly clientId: SimklClientId
  readonly appName: SimklAppName
  readonly appVersion: SimklAppVersion
  readonly accessToken: Option.Option<Redacted.Redacted<string>>
  readonly fetch: Option.Option<SimklFetch>
  readonly apiUrl: string
  readonly authUrl: string
  readonly dataUrl: string
}

export type SimklClientShape = SimklEndpoints & {
  readonly get: SimklRequestMethod<"get">
  readonly post: SimklRequestMethod<"post">
  readonly del: SimklRequestMethod<"delete">
}

const environmentConfig = Config.all({
  clientId: Config.string("SIMKL_CLIENT_ID"),
  appName: Config.string("SIMKL_APP_NAME"),
  appVersion: Config.string("SIMKL_APP_VERSION"),
  accessToken: Config.option(Config.redacted("SIMKL_ACCESS_TOKEN")),
})

const normalizeConfig = Effect.fn("SimklClient.normalizeConfig")(function* (
  input: SimklClientConfigInput,
): Effect.fn.Return<SimklClientConfig, SimklConfigurationError> {
  const core = yield* Schema.decodeUnknown(CoreConfig)(input).pipe(
    Effect.catchTag("ParseError", (error) =>
      Effect.fail(
        new SimklConfigurationError({
          message: `Invalid Simkl client configuration: ${error.message}`,
        }),
      ),
    ),
  )

  return {
    ...core,
    accessToken: Option.fromNullable(input.accessToken),
    fetch: Option.fromNullable(
      input.cache === undefined
        ? input.transport?.fetch ?? input.fetch
        : makeCachedFetch(
            input.transport?.fetch ?? input.fetch ?? ((request) => globalThis.fetch(request)),
            input.cache,
            input.cacheOptions,
          ),
    ),
    apiUrl: input.apiUrl ?? API_URL,
    authUrl: input.authUrl ?? AUTH_URL,
    dataUrl: input.dataUrl ?? DATA_URL,
  }
})

const requestMessage = (body: unknown, fallback: string): string => {
  if (typeof body === "object" && body !== null && "error" in body) {
    const error = body.error
    return typeof error === "string" ? error : fallback
  }

  return fallback
}

const failResponse = (
  method: SimklMethod,
  path: string,
  response: Response,
  body: unknown,
): Effect.Effect<never, SimklClientError> => {
  const context = { method: method.toUpperCase(), path }

  switch (response.status) {
    case 400:
      return Effect.fail(
        new SimklInvalidRequestError({
          ...context,
          message: requestMessage(body, "Simkl rejected the request"),
          body,
        }),
      )
    case 401:
      return Effect.fail(
        new SimklUnauthorizedError({
          ...context,
          message: requestMessage(body, "A valid Simkl access token is required"),
          body,
        }),
      )
    case 403:
      return Effect.fail(
        new SimklForbiddenError({
          ...context,
          message: requestMessage(body, "The Simkl token cannot perform this operation"),
          body,
        }),
      )
    case 404:
      return Effect.fail(
        new SimklNotFoundError({
          ...context,
          message: requestMessage(body, "The requested Simkl resource was not found"),
          body,
        }),
      )
    case 412:
      return Effect.fail(
        new SimklClientIdRejectedError({
          ...context,
          message: requestMessage(body, "Simkl rejected the client ID"),
          body,
        }),
      )
    case 409:
      return Effect.fail(
        new SimklConflictError({
          ...context,
          message: requestMessage(body, "The Simkl resource conflicts with this request"),
          body,
        }),
      )
    case 429: {
      const rateLimit = readRateLimit(response.headers)
      return Effect.fail(
        new SimklRateLimitExceededError({
          ...context,
          message: requestMessage(body, "The Simkl rate limit was exceeded"),
          retryAfterSeconds: rateLimit.retryAfterSeconds,
          resetAtEpochSeconds: rateLimit.resetAtEpochSeconds,
          body,
        }),
      )
    }
    case 500:
      return Effect.fail(
        new SimklServerError({
          ...context,
          message: requestMessage(body, "Simkl encountered an internal error"),
          body,
        }),
      )
    case 502:
      return Effect.fail(
        new SimklBadGatewayError({
          ...context,
          message: requestMessage(body, "Simkl is temporarily unreachable"),
          body,
        }),
      )
    case 503:
      return Effect.fail(
        new SimklServiceUnavailableError({
          ...context,
          message: requestMessage(body, "Simkl is temporarily unavailable"),
          retryAfterSeconds: readRateLimit(response.headers).retryAfterSeconds,
          body,
        }),
      )
    default:
      return Effect.fail(
        new SimklUnexpectedResponseError({
          ...context,
          status: response.status,
          message: requestMessage(body, `Unexpected Simkl response: HTTP ${response.status}`),
          body,
        }),
      )
  }
}

const middleware = (
  config: SimklClientConfig,
  includeApplicationParameters: boolean,
  includeAccessToken: boolean,
) => ({
  onRequest({ request }: { readonly request: Request }): Request {
    const url = new URL(request.url)
    const next = new Request(url, request)

    if (includeApplicationParameters) {
      url.searchParams.set("client_id", config.clientId)
      url.searchParams.set("app-name", config.appName)
      url.searchParams.set("app-version", config.appVersion)
      next.headers.set("User-Agent", `${config.appName}/${config.appVersion}`)
    }

    if (includeAccessToken) {
      Option.match(config.accessToken, {
        onNone: () => undefined,
        onSome: (token) => next.headers.set("Authorization", `Bearer ${Redacted.value(token)}`),
      })
    }

    return new Request(url, next)
  },
})

const makeOpenApiClient = (
  config: SimklClientConfig,
  baseUrl: string,
  includeApplicationParameters: boolean,
  includeAccessToken: boolean,
): Client<SimklPaths> => {
  const fetchOption = Option.match(config.fetch, {
    onNone: () => ({}),
    onSome: (fetch) => ({ fetch }),
  })
  const client = createClient<SimklPaths>({ baseUrl, ...fetchOption })
  client.use(middleware(config, includeApplicationParameters, includeAccessToken))
  return client
}

export const makeSimklClient = Effect.fn("SimklClient.make")(function* (
  input: SimklClientConfigInput,
): Effect.fn.Return<SimklClientShape, SimklConfigurationError> {
  const config = yield* normalizeConfig(input)
  const api = makeOpenApiClient(config, config.apiUrl, true, true)
  const auth = makeOpenApiClient(config, config.authUrl, true, false)
  const data = makeOpenApiClient(config, config.dataUrl, false, false)

  const selectClient = (path: string): Client<SimklPaths> => {
    if (path.startsWith("/calendar/") || path.startsWith("/discover/")) {
      return data
    }
    if (path === "/oauth/authorize") {
      return auth
    }
    return api
  }

  const request = Effect.fn("SimklClient.request")(function* <
    Method extends SimklMethod,
    Path extends SimklPath<Method>,
    Init extends SimklRequestOptions<Method, Path>,
  >(
    method: Method,
    path: Path,
    ...init: SimklInitTuple<Init>
  ): Effect.fn.Return<
    | SimklResponse<SimklSuccessData<SimklFetchResponse<Method, Path, Init>>>
    | SimklRedirectResponse,
    SimklClientError
  > {
    const client = selectClient(path)
    const result = yield* Effect.tryPromise({
      try: () => client.request<Method, Path, Init>(method, path, ...init),
      catch: (cause) =>
        new SimklTransportError({
          method: method.toUpperCase(),
          path,
          message: cause instanceof Error ? cause.message : String(cause),
        }),
    })

    if (result.response.status >= 300 && result.response.status < 400) {
      return makeRedirectResponse(result.response)
    }

    if ("data" in result) {
      return makeResponse(result.data, result.response)
    }

    return yield* failResponse(method, path, result.response, result.error)
  })

  const endpoint = <
    Method extends SimklMethod,
    Path extends SimklPath<Method>,
  >(
    method: Method,
    path: Path,
  ): SimklEndpoint<Method, Path> =>
    Effect.fn(`SimklClient.${method}.${path}`)(function* <
      Init extends SimklRequestOptions<Method, Path>,
    >(...init: SimklInitTuple<Init>) {
      return yield* request(method, path, ...init)
    })

  return {
    get: <Path extends SimklPath<"get">, Init extends SimklRequestOptions<"get", Path>>(
      path: Path,
      ...init: SimklInitTuple<Init>
    ) => request("get", path, ...init),
    post: <Path extends SimklPath<"post">, Init extends SimklRequestOptions<"post", Path>>(
      path: Path,
      ...init: SimklInitTuple<Init>
    ) => request("post", path, ...init),
    del: <Path extends SimklPath<"delete">, Init extends SimklRequestOptions<"delete", Path>>(
      path: Path,
      ...init: SimklInitTuple<Init>
    ) => request("delete", path, ...init),
    anime: {
      details: endpoint("get", "/anime/{id}"),
      airing: endpoint("get", "/anime/airing"),
      best: endpoint("get", "/anime/best/{filter}"),
      episodes: endpoint("get", "/anime/episodes/{id}"),
      genres: endpoint("get", "/anime/genres/{genre}/{type}/{network}/{year}/{sort}"),
      premieres: endpoint("get", "/anime/premieres/{param}"),
    },
    auth: {
      authorize: endpoint("get", "/oauth/authorize"),
      requestPin: endpoint("get", "/oauth/pin"),
      exchangeToken: endpoint("post", "/oauth/token"),
      pollPin: endpoint("get", "/oauth/pin/{user_code}"),
    },
    calendar: {
      rolling: endpoint("get", "/calendar/{type}.json"),
      monthly: endpoint("get", "/calendar/{year}/{month}/{type}.json"),
    },
    changes: { recent: endpoint("get", "/changes") },
    movies: {
      details: endpoint("get", "/movies/{id}"),
      genres: endpoint("get", "/movies/genres/{genre}/{type}/{country}/{year}/{sort}"),
    },
    ratings: { community: endpoint("get", "/ratings/{type}") },
    redirect: { resolve: endpoint("get", "/redirect") },
    scrobble: {
      checkIn: endpoint("post", "/scrobble/checkin"),
      pause: endpoint("post", "/scrobble/pause"),
      start: endpoint("post", "/scrobble/start"),
      stop: endpoint("post", "/scrobble/stop"),
    },
    search: {
      byFile: endpoint("post", "/search/file"),
      byId: endpoint("get", "/search/id"),
      random: endpoint("post", "/search/random"),
      byText: endpoint("get", "/search/{type}"),
    },
    sync: {
      activities: endpoint("get", "/sync/activities"),
      addToList: endpoint("post", "/sync/add-to-list"),
      allItems: endpoint("get", "/sync/all-items/{type}/{status}"),
      addHistory: endpoint("post", "/sync/history"),
      removeHistory: endpoint("post", "/sync/history/remove"),
      deletePlayback: endpoint("delete", "/sync/playback/{id}"),
      allPlayback: endpoint("get", "/sync/playback"),
      playbackByType: endpoint("get", "/sync/playback/{type}"),
      addRatings: endpoint("post", "/sync/ratings"),
      removeRatings: endpoint("post", "/sync/ratings/remove"),
      userRatings: endpoint("get", "/sync/ratings/{type}/{rating}"),
      watched: endpoint("post", "/sync/watched"),
    },
    trending: {
      combined: endpoint("get", "/discover/trending/{file}.json"),
      byType: endpoint("get", "/discover/trending/{type}/{file}.json"),
      dvd: endpoint("get", "/discover/dvd/{file}.json"),
    },
    tv: {
      details: endpoint("get", "/tv/{id}"),
      airing: endpoint("get", "/tv/airing"),
      best: endpoint("get", "/tv/best/{filter}"),
      episodes: endpoint("get", "/tv/episodes/{id}"),
      genres: endpoint("get", "/tv/genres/{genre}/{type}/{country}/{network}/{year}/{sort}"),
      premieres: endpoint("get", "/tv/premieres/{param}"),
    },
    users: {
      recentlyWatchedBackground: endpoint("get", "/users/recently-watched-background/{user_id}"),
      settings: endpoint("post", "/users/settings"),
      stats: endpoint("post", "/users/{user_id}/stats"),
    },
  }
})

/** Direct, object-oriented facade over the Effect-powered client. */
export class Simkl {
  readonly get: SimklRequestMethod<"get">
  readonly post: SimklRequestMethod<"post">
  readonly del: SimklRequestMethod<"delete">
  readonly anime: SimklEndpoints["anime"]
  readonly auth: SimklEndpoints["auth"]
  readonly calendar: SimklEndpoints["calendar"]
  readonly changes: SimklEndpoints["changes"]
  readonly movies: SimklEndpoints["movies"]
  readonly ratings: SimklEndpoints["ratings"]
  readonly redirect: SimklEndpoints["redirect"]
  readonly scrobble: SimklEndpoints["scrobble"]
  readonly search: SimklEndpoints["search"]
  readonly sync: SimklEndpoints["sync"]
  readonly trending: SimklEndpoints["trending"]
  readonly tv: SimklEndpoints["tv"]
  readonly users: SimklEndpoints["users"]

  private constructor(
    service: SimklClientShape,
    readonly cache: Option.Option<SimklCacheControl>,
  ) {
    this.get = service.get
    this.post = service.post
    this.del = service.del
    this.anime = service.anime
    this.auth = service.auth
    this.calendar = service.calendar
    this.changes = service.changes
    this.movies = service.movies
    this.ratings = service.ratings
    this.redirect = service.redirect
    this.scrobble = service.scrobble
    this.search = service.search
    this.sync = service.sync
    this.trending = service.trending
    this.tv = service.tv
    this.users = service.users
  }

  static readonly fromClient = (
    service: SimklClientShape,
    cache: Option.Option<SimklCacheControl> = Option.none(),
  ): Simkl => new Simkl(service, cache)

  static readonly make = Effect.fn("Simkl.make")(function* (config: SimklClientConfigInput) {
    const service = yield* makeSimklClient(config)
    return Simkl.fromClient(service)
  })
}

export class SimklClient extends Effect.Service<SimklClient>()("@get-air/simkl/SimklClient", {
  accessors: true,
  effect: makeSimklClient,
}) {
  static readonly layerConfig = Layer.unwrapEffect(
    environmentConfig.pipe(
      Effect.map(({ accessToken, ...config }) =>
        Option.match(accessToken, {
          onNone: () => SimklClient.Default(config),
          onSome: (token) => SimklClient.Default({ ...config, accessToken: token }),
        }),
      ),
    ),
  )
}

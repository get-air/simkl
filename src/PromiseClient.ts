import { Effect, Either, Option, Redacted } from "effect"
import {
  makeSimklClient,
  type SimklClientShape,
} from "./Client.js"
import type { SimklClientError, SimklConfigurationError } from "./Errors.js"
import type { SimklRedirectResponse as EffectRedirectResponse, SimklResponse as EffectResponse } from "./Response.js"
import type { SimklRequestMethod } from "./Types.js"
import {
  type SimklError,
  type SimklErrorTag,
  type SimklOptions,
  type SimklPromiseEndpoints,
  type SimklPromiseRequestMethod,
  type SimklRedirectResponse,
  type SimklResponse,
} from "./PromiseTypes.js"

type EffectClientError = SimklClientError | SimklConfigurationError
type EffectResult<A> = Effect.Effect<A, EffectClientError>

const optionalNumber = (value: Option.Option<number>): number | undefined =>
  Option.getOrUndefined(value)

const pagination = (value: EffectResponse<unknown>["pagination"]) => {
  const page = optionalNumber(value.page)
  const limit = optionalNumber(value.limit)
  const itemCount = optionalNumber(value.itemCount)
  const pageCount = optionalNumber(value.pageCount)
  return {
    ...(page === undefined ? {} : { page }),
    ...(limit === undefined ? {} : { limit }),
    ...(itemCount === undefined ? {} : { itemCount }),
    ...(pageCount === undefined ? {} : { pageCount }),
  }
}

const rateLimit = (value: EffectResponse<unknown>["rateLimit"]) => {
  const limit = optionalNumber(value.limit)
  const remaining = optionalNumber(value.remaining)
  const resetAtEpochSeconds = optionalNumber(value.resetAtEpochSeconds)
  const retryAfterSeconds = optionalNumber(value.retryAfterSeconds)
  return {
    ...(limit === undefined ? {} : { limit }),
    ...(remaining === undefined ? {} : { remaining }),
    ...(resetAtEpochSeconds === undefined ? {} : { resetAtEpochSeconds }),
    ...(retryAfterSeconds === undefined ? {} : { retryAfterSeconds }),
  }
}

const makePublicError = (failure: EffectClientError): SimklError => {
  const source = failure as EffectClientError & {
    readonly method?: string
    readonly path?: string
    readonly body?: unknown
    readonly status?: number
    readonly retryAfterSeconds?: Option.Option<number>
    readonly resetAtEpochSeconds?: Option.Option<number>
  }
  const error = new Error(failure.message) as SimklError

  Object.defineProperty(error, "_tag", {
    value: failure._tag as SimklErrorTag,
    enumerable: true,
  })
  error.name = failure._tag
  Object.assign(error, {
    ...(source.method === undefined ? {} : { method: source.method }),
    ...(source.path === undefined ? {} : { path: source.path }),
    ...(source.body === undefined ? {} : { body: source.body }),
    ...(source.status === undefined ? {} : { status: source.status }),
    ...(source.retryAfterSeconds === undefined || Option.isNone(source.retryAfterSeconds)
      ? {}
      : { retryAfterSeconds: source.retryAfterSeconds.value }),
    ...(source.resetAtEpochSeconds === undefined || Option.isNone(source.resetAtEpochSeconds)
      ? {}
      : { resetAtEpochSeconds: source.resetAtEpochSeconds.value }),
  })

  return error
}

const run = async <A>(effect: EffectResult<A>): Promise<A> => {
  const result = await Effect.runPromise(Effect.either(effect))
  if (Either.isLeft(result)) {
    throw makePublicError(result.left)
  }
  return result.right
}

const toPublicResponse = <A>(
  value: EffectResponse<A> | EffectRedirectResponse,
): SimklResponse<A> | SimklRedirectResponse => {
  if (value._tag === "SimklRedirectResponse") {
    const location = Option.getOrUndefined(value.location)
    return {
      _tag: value._tag,
      ...(location === undefined ? {} : { location }),
      response: value.response,
      pagination: pagination(value.pagination),
      rateLimit: rateLimit(value.rateLimit),
    }
  }

  return {
    _tag: value._tag,
    data: value.data,
    response: value.response,
    pagination: pagination(value.pagination),
    rateLimit: rateLimit(value.rateLimit),
  }
}

const runResponse = async <A>(
  effect: EffectResult<EffectResponse<A> | EffectRedirectResponse>,
): Promise<SimklResponse<A> | SimklRedirectResponse> =>
  toPublicResponse(await run(effect))

type UnknownEffectEndpoint = (...args: ReadonlyArray<unknown>) => EffectResult<
  EffectResponse<unknown> | EffectRedirectResponse
>

const wrapGroup = (group: object): object =>
  Object.fromEntries(
    Object.entries(group).map(([name, value]) => {
      const endpoint = value as UnknownEffectEndpoint
      return [name, (...args: ReadonlyArray<unknown>) => runResponse(endpoint(...args))]
    }),
  )

const wrapEndpoints = (service: SimklClientShape): SimklPromiseEndpoints =>
  ({
    anime: wrapGroup(service.anime),
    auth: wrapGroup(service.auth),
    calendar: wrapGroup(service.calendar),
    changes: wrapGroup(service.changes),
    movies: wrapGroup(service.movies),
    ratings: wrapGroup(service.ratings),
    redirect: wrapGroup(service.redirect),
    scrobble: wrapGroup(service.scrobble),
    search: wrapGroup(service.search),
    sync: wrapGroup(service.sync),
    trending: wrapGroup(service.trending),
    tv: wrapGroup(service.tv),
    users: wrapGroup(service.users),
  }) as SimklPromiseEndpoints

const wrapRequest = <Method extends "get" | "post" | "delete">(
  request: SimklRequestMethod<Method>,
): SimklPromiseRequestMethod<Method> =>
  ((path: unknown, ...init: ReadonlyArray<unknown>) =>
    runResponse(
      (request as unknown as UnknownEffectEndpoint)(path, ...init),
    )) as SimklPromiseRequestMethod<Method>

/** Promise-based facade over the Effect-native Simkl implementation. */
export class Simkl {
  readonly get: SimklPromiseRequestMethod<"get">
  readonly post: SimklPromiseRequestMethod<"post">
  readonly del: SimklPromiseRequestMethod<"delete">
  readonly anime: SimklPromiseEndpoints["anime"]
  readonly auth: SimklPromiseEndpoints["auth"]
  readonly calendar: SimklPromiseEndpoints["calendar"]
  readonly changes: SimklPromiseEndpoints["changes"]
  readonly movies: SimklPromiseEndpoints["movies"]
  readonly ratings: SimklPromiseEndpoints["ratings"]
  readonly redirect: SimklPromiseEndpoints["redirect"]
  readonly scrobble: SimklPromiseEndpoints["scrobble"]
  readonly search: SimklPromiseEndpoints["search"]
  readonly sync: SimklPromiseEndpoints["sync"]
  readonly trending: SimklPromiseEndpoints["trending"]
  readonly tv: SimklPromiseEndpoints["tv"]
  readonly users: SimklPromiseEndpoints["users"]

  private constructor(service: SimklClientShape) {
    const endpoints = wrapEndpoints(service)
    this.get = wrapRequest(service.get)
    this.post = wrapRequest(service.post)
    this.del = wrapRequest(service.del)
    this.anime = endpoints.anime
    this.auth = endpoints.auth
    this.calendar = endpoints.calendar
    this.changes = endpoints.changes
    this.movies = endpoints.movies
    this.ratings = endpoints.ratings
    this.redirect = endpoints.redirect
    this.scrobble = endpoints.scrobble
    this.search = endpoints.search
    this.sync = endpoints.sync
    this.trending = endpoints.trending
    this.tv = endpoints.tv
    this.users = endpoints.users
  }

  static async make(options: SimklOptions): Promise<Simkl> {
    const { accessToken, ...config } = options
    const service = await run(
      makeSimklClient({
        ...config,
        ...(accessToken === undefined ? {} : { accessToken: Redacted.make(accessToken) }),
      }),
    )
    return new Simkl(service)
  }
}

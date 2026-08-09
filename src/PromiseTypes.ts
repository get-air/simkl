import type { SimklClientConfigInput, SimklFetch } from "./Client.js"
import type { endpointCatalog } from "./Endpoints.js"
import type {
  SimklFetchResponse,
  SimklInitTuple,
  SimklMethod,
  SimklPath,
  SimklRequestOptions,
  SimklSuccessData,
} from "./Types.js"

export interface SimklOptions extends Omit<SimklClientConfigInput, "accessToken" | "cacheOptions"> {
  readonly accessToken?: string
}

export type { SimklFetch }

export interface SimklPagination {
  readonly page?: number
  readonly limit?: number
  readonly itemCount?: number
  readonly pageCount?: number
}

export interface SimklRateLimit {
  readonly limit?: number
  readonly remaining?: number
  readonly resetAtEpochSeconds?: number
  readonly retryAfterSeconds?: number
}

export interface SimklResponse<A> {
  readonly _tag: "SimklResponse"
  readonly data: A
  readonly response: Response
  readonly pagination: SimklPagination
  readonly rateLimit: SimklRateLimit
}

export interface SimklRedirectResponse {
  readonly _tag: "SimklRedirectResponse"
  readonly location?: string
  readonly response: Response
  readonly pagination: SimklPagination
  readonly rateLimit: SimklRateLimit
}

export type SimklPromiseEndpoint<
  Method extends SimklMethod,
  Path extends SimklPath<Method>,
> = <Init extends SimklRequestOptions<Method, Path>>(
  ...init: SimklInitTuple<Init>
) => Promise<
  SimklResponse<SimklSuccessData<SimklFetchResponse<Method, Path, Init>>> | SimklRedirectResponse
>

export interface SimklPromiseRequestMethod<Method extends SimklMethod> {
  <Path extends SimklPath<Method>, Init extends SimklRequestOptions<Method, Path>>(
    path: Path,
    ...init: SimklInitTuple<Init>
  ): Promise<
    SimklResponse<SimklSuccessData<SimklFetchResponse<Method, Path, Init>>> | SimklRedirectResponse
  >
}

type BindPromiseEndpoint<Descriptor> = Descriptor extends {
  readonly method: infer Method extends SimklMethod
  readonly path: infer Path
}
  ? Path extends SimklPath<Method>
    ? SimklPromiseEndpoint<Method, Path>
    : never
  : never

export type SimklPromiseEndpoints = {
  readonly [Group in keyof typeof endpointCatalog]: {
    readonly [Name in keyof (typeof endpointCatalog)[Group]]: BindPromiseEndpoint<
      (typeof endpointCatalog)[Group][Name]
    >
  }
}

export const simklErrorTags = [
  "SimklTransportError",
  "SimklInvalidRequestError",
  "SimklUnauthorizedError",
  "SimklForbiddenError",
  "SimklNotFoundError",
  "SimklConflictError",
  "SimklClientIdRejectedError",
  "SimklRateLimitExceededError",
  "SimklServerError",
  "SimklBadGatewayError",
  "SimklServiceUnavailableError",
  "SimklUnexpectedResponseError",
  "SimklConfigurationError",
] as const

export type SimklErrorTag = (typeof simklErrorTags)[number]

export interface SimklError extends Error {
  readonly _tag: SimklErrorTag
  readonly method?: string
  readonly path?: string
  readonly body?: unknown
  readonly status?: number
  readonly retryAfterSeconds?: number
  readonly resetAtEpochSeconds?: number
}

export const isSimklError = (value: unknown): value is SimklError =>
  value instanceof Error &&
  "_tag" in value &&
  simklErrorTags.includes(value._tag as SimklErrorTag)

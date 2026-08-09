import { Option } from "effect"
import { parseOptionalNumber } from "./Errors.js"

export interface SimklPagination {
  readonly page: Option.Option<number>
  readonly limit: Option.Option<number>
  readonly itemCount: Option.Option<number>
  readonly pageCount: Option.Option<number>
}

export interface SimklRateLimit {
  readonly limit: Option.Option<number>
  readonly remaining: Option.Option<number>
  readonly resetAtEpochSeconds: Option.Option<number>
  readonly retryAfterSeconds: Option.Option<number>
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
  readonly location: Option.Option<string>
  readonly response: Response
  readonly pagination: SimklPagination
  readonly rateLimit: SimklRateLimit
}

export const readPagination = (headers: Headers): SimklPagination => ({
  page: parseOptionalNumber(headers.get("x-pagination-page")),
  limit: parseOptionalNumber(headers.get("x-pagination-limit")),
  itemCount: parseOptionalNumber(headers.get("x-pagination-item-count")),
  pageCount: parseOptionalNumber(headers.get("x-pagination-page-count")),
})

export const readRateLimit = (headers: Headers): SimklRateLimit => ({
  limit: parseOptionalNumber(headers.get("x-ratelimit-limit")),
  remaining: parseOptionalNumber(headers.get("x-ratelimit-remaining")),
  resetAtEpochSeconds: parseOptionalNumber(headers.get("x-ratelimit-reset")),
  retryAfterSeconds: parseOptionalNumber(headers.get("retry-after")),
})

export const makeResponse = <A>(data: A, response: Response): SimklResponse<A> => ({
  _tag: "SimklResponse",
  data,
  response,
  pagination: readPagination(response.headers),
  rateLimit: readRateLimit(response.headers),
})

export const makeRedirectResponse = (response: Response): SimklRedirectResponse => ({
  _tag: "SimklRedirectResponse",
  location: Option.fromNullable(response.headers.get("location")),
  response,
  pagination: readPagination(response.headers),
  rateLimit: readRateLimit(response.headers),
})

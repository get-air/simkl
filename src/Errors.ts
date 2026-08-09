import { Option, Schema } from "effect"

export class SimklTransportError extends Schema.TaggedError<SimklTransportError>()(
  "SimklTransportError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
  },
) {}

export class SimklInvalidRequestError extends Schema.TaggedError<SimklInvalidRequestError>()(
  "SimklInvalidRequestError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklUnauthorizedError extends Schema.TaggedError<SimklUnauthorizedError>()(
  "SimklUnauthorizedError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklForbiddenError extends Schema.TaggedError<SimklForbiddenError>()(
  "SimklForbiddenError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklNotFoundError extends Schema.TaggedError<SimklNotFoundError>()(
  "SimklNotFoundError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklClientIdRejectedError extends Schema.TaggedError<SimklClientIdRejectedError>()(
  "SimklClientIdRejectedError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklConflictError extends Schema.TaggedError<SimklConflictError>()(
  "SimklConflictError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklRateLimitExceededError extends Schema.TaggedError<SimklRateLimitExceededError>()(
  "SimklRateLimitExceededError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    retryAfterSeconds: Schema.Option(Schema.Number),
    resetAtEpochSeconds: Schema.Option(Schema.Number),
    body: Schema.Unknown,
  },
) {}

export class SimklUnexpectedResponseError extends Schema.TaggedError<SimklUnexpectedResponseError>()(
  "SimklUnexpectedResponseError",
  {
    method: Schema.String,
    path: Schema.String,
    status: Schema.Number,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklServerError extends Schema.TaggedError<SimklServerError>()(
  "SimklServerError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklBadGatewayError extends Schema.TaggedError<SimklBadGatewayError>()(
  "SimklBadGatewayError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

export class SimklServiceUnavailableError extends Schema.TaggedError<SimklServiceUnavailableError>()(
  "SimklServiceUnavailableError",
  {
    method: Schema.String,
    path: Schema.String,
    message: Schema.String,
    retryAfterSeconds: Schema.Option(Schema.Number),
    body: Schema.Unknown,
  },
) {}

export class SimklConfigurationError extends Schema.TaggedError<SimklConfigurationError>()(
  "SimklConfigurationError",
  {
    message: Schema.String,
  },
) {}

export type SimklClientError =
  | SimklTransportError
  | SimklInvalidRequestError
  | SimklUnauthorizedError
  | SimklForbiddenError
  | SimklNotFoundError
  | SimklConflictError
  | SimklClientIdRejectedError
  | SimklRateLimitExceededError
  | SimklServerError
  | SimklBadGatewayError
  | SimklServiceUnavailableError
  | SimklUnexpectedResponseError

export const parseOptionalNumber = (value: string | null): Option.Option<number> => {
  if (value === null || value.trim() === "") {
    return Option.none()
  }

  const parsed = Number(value)
  return Number.isFinite(parsed) ? Option.some(parsed) : Option.none()
}

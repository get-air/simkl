import { Option, Schema } from "effect"

const REQUEST_ERROR_FIELDS = {
  method: Schema.String,
  path: Schema.String,
  message: Schema.String,
}
const RESPONSE_ERROR_FIELDS = { ...REQUEST_ERROR_FIELDS, body: Schema.Unknown }

export class SimklTransportError extends Schema.TaggedError<SimklTransportError>()(
  "SimklTransportError",
  REQUEST_ERROR_FIELDS,
) {}

export class SimklInvalidRequestError extends Schema.TaggedError<SimklInvalidRequestError>()(
  "SimklInvalidRequestError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklUnauthorizedError extends Schema.TaggedError<SimklUnauthorizedError>()(
  "SimklUnauthorizedError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklForbiddenError extends Schema.TaggedError<SimklForbiddenError>()(
  "SimklForbiddenError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklNotFoundError extends Schema.TaggedError<SimklNotFoundError>()(
  "SimklNotFoundError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklClientIdRejectedError extends Schema.TaggedError<SimklClientIdRejectedError>()(
  "SimklClientIdRejectedError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklConflictError extends Schema.TaggedError<SimklConflictError>()(
  "SimklConflictError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklRateLimitExceededError extends Schema.TaggedError<SimklRateLimitExceededError>()(
  "SimklRateLimitExceededError",
  {
    ...RESPONSE_ERROR_FIELDS,
    retryAfterSeconds: Schema.Option(Schema.Number),
    resetAtEpochSeconds: Schema.Option(Schema.Number),
  },
) {}

export class SimklUnexpectedResponseError extends Schema.TaggedError<SimklUnexpectedResponseError>()(
  "SimklUnexpectedResponseError",
  {
    ...RESPONSE_ERROR_FIELDS,
    status: Schema.Number,
  },
) {}

export class SimklServerError extends Schema.TaggedError<SimklServerError>()(
  "SimklServerError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklBadGatewayError extends Schema.TaggedError<SimklBadGatewayError>()(
  "SimklBadGatewayError",
  RESPONSE_ERROR_FIELDS,
) {}

export class SimklServiceUnavailableError extends Schema.TaggedError<SimklServiceUnavailableError>()(
  "SimklServiceUnavailableError",
  {
    ...RESPONSE_ERROR_FIELDS,
    retryAfterSeconds: Schema.Option(Schema.Number),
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

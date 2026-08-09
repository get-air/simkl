import type { Effect } from "effect"
import type { FetchResponse, MaybeOptionalInit } from "openapi-fetch"
import type { HttpMethod, MediaType, PathsWithMethod, RequiredKeysOf } from "openapi-typescript-helpers"
import type { paths } from "./generated/openapi.js"
import type { SimklClientError } from "./Errors.js"
import type { SimklRedirectResponse, SimklResponse } from "./Response.js"

type StandardQueryParameter = "client_id" | "app-name" | "app-version"
type StandardHeaderParameter = "User-Agent" | "Authorization"

type ParameterWithout<Parameters, Key extends PropertyKey, Removed extends PropertyKey> =
  Key extends keyof Parameters ? Omit<Parameters[Key], Removed> : never

type ConfiguredParameter<
  Parameters,
  Key extends "query" | "header",
  Removed extends PropertyKey,
> = Key extends keyof Parameters
  ? RequiredKeysOf<ParameterWithout<Parameters, Key, Removed>> extends never
    ? { readonly [Field in Key]?: ParameterWithout<Parameters, Key, Removed> }
    : { readonly [Field in Key]: ParameterWithout<Parameters, Key, Removed> }
  : object

type WithoutStandardParameters<Parameters> = Omit<Parameters, "query" | "header"> &
  ConfiguredParameter<Parameters, "query", StandardQueryParameter> &
  ConfiguredParameter<Parameters, "header", StandardHeaderParameter>

type ConfiguredOperation<Operation> = Operation extends {
  readonly parameters: infer Parameters
}
  ? Omit<Operation, "parameters"> & {
      readonly parameters: WithoutStandardParameters<Parameters>
    }
  : Operation

type ConfiguredPath<Path> = {
  readonly [Key in keyof Path]: Key extends HttpMethod ? ConfiguredOperation<Path[Key]> : Path[Key]
}

/** OpenAPI paths after removing parameters supplied by the configured client. */
export type SimklPaths = {
  readonly [Path in keyof paths]: ConfiguredPath<paths[Path]>
}

export type SimklMethod = Extract<HttpMethod, "get" | "post" | "delete">

export type SimklPath<Method extends SimklMethod> = PathsWithMethod<SimklPaths, Method>

export type SimklRequestOptions<
  Method extends SimklMethod,
  Path extends SimklPath<Method>,
> = MaybeOptionalInit<SimklPaths[Path], Method>

export type SimklInitTuple<Init> = RequiredKeysOf<Init> extends never
  ? [init?: Init & { readonly [key: string]: unknown }]
  : [init: Init & { readonly [key: string]: unknown }]

export type SimklFetchResponse<
  Method extends SimklMethod,
  Path extends SimklPath<Method>,
  Init,
> = FetchResponse<
  NonNullable<SimklPaths[Path][Method]> & Readonly<Record<string | number, unknown>>,
  Init,
  MediaType
>

export type SimklSuccessData<FetchResult> = FetchResult extends { readonly data: infer Data }
  ? Data
  : never

export type SimklEndpoint<
  Method extends SimklMethod,
  Path extends SimklPath<Method>,
> = <Init extends SimklRequestOptions<Method, Path>>(
  ...init: SimklInitTuple<Init>
) => Effect.Effect<
  SimklResponse<SimklSuccessData<SimklFetchResponse<Method, Path, Init>>> | SimklRedirectResponse,
  SimklClientError
>

export interface SimklRequestMethod<Method extends SimklMethod> {
  <Path extends SimklPath<Method>, Init extends SimklRequestOptions<Method, Path>>(
    path: Path,
    ...init: SimklInitTuple<Init>
  ): Effect.Effect<
    SimklResponse<SimklSuccessData<SimklFetchResponse<Method, Path, Init>>> | SimklRedirectResponse,
    SimklClientError
  >
}

export interface SimklEndpointDescriptor {
  readonly method: SimklMethod
  readonly path: string
}

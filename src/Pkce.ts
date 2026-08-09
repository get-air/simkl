import { Effect, Schema } from "effect"

export const PkceVerifier = Schema.String.pipe(
  Schema.minLength(43),
  Schema.maxLength(128),
  Schema.pattern(/^[A-Za-z0-9._~-]+$/),
  Schema.brand("@get-air/simkl/PkceVerifier"),
)
export type PkceVerifier = typeof PkceVerifier.Type

export const PkceChallenge = Schema.String.pipe(
  Schema.pattern(/^[A-Za-z0-9_-]+$/),
  Schema.brand("@get-air/simkl/PkceChallenge"),
)
export type PkceChallenge = typeof PkceChallenge.Type

export const PkcePair = Schema.Struct({
  verifier: PkceVerifier,
  challenge: PkceChallenge,
  method: Schema.Literal("S256"),
})
export type PkcePair = typeof PkcePair.Type

export class SimklPkceGenerationError extends Schema.TaggedError<SimklPkceGenerationError>()(
  "SimklPkceGenerationError",
  { message: Schema.String },
) {}

const base64Url = (bytes: Uint8Array): string => {
  let binary = ""
  for (const byte of bytes) {
    binary += String.fromCharCode(byte)
  }
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "")
}

export const makePkcePair = Effect.fn("SimklPkce.makePair")(() =>
  Effect.tryPromise({
    try: async () => {
      const random = globalThis.crypto.getRandomValues(new Uint8Array(32))
      const verifier = base64Url(random)
      const digest = await globalThis.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(verifier),
      )

      return PkcePair.make({
        verifier: PkceVerifier.make(verifier),
        challenge: PkceChallenge.make(base64Url(new Uint8Array(digest))),
        method: "S256",
      })
    },
    catch: (cause) =>
      new SimklPkceGenerationError({
        message: cause instanceof Error ? cause.message : String(cause),
      }),
  }),
)

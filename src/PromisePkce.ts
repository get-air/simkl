import { Effect, Either } from "effect"
import { makePkcePair as makeEffectPkcePair } from "./Pkce.js"

export interface PkcePair {
  readonly verifier: string
  readonly challenge: string
  readonly method: "S256"
}

export const makePkcePair = async (): Promise<PkcePair> => {
  const result = await Effect.runPromise(Effect.either(makeEffectPkcePair()))
  return Either.match(result, {
    onLeft: (failure) => {
      const error = new Error(failure.message)
      error.name = failure._tag
      return Promise.reject(error)
    },
    onRight: (pair) => Promise.resolve({
      verifier: pair.verifier,
      challenge: pair.challenge,
      method: pair.method,
    }),
  })
}

import { it } from "@effect/vitest"
import { Effect } from "effect"
import { SimklClient } from "../src/effect.js"

it.effect("calls the live Simkl API with environment-provided test credentials", () =>
  Effect.gen(function* () {
    const simkl = yield* SimklClient
    const response = yield* simkl.movies.details({ params: { path: { id: "5392" } } })

    if (response._tag === "SimklRedirectResponse") {
      return yield* Effect.dieMessage("Movie details unexpectedly redirected")
    }

    const data = response.data
    if (typeof data !== "object" || data === null || !("title" in data) || !("year" in data)) {
      return yield* Effect.dieMessage("Movie details returned an unexpected payload")
    }

    yield* Effect.log("Live Simkl request succeeded", {
      title: String(data.title),
      year: String(data.year),
    })
  }).pipe(Effect.provide(SimklClient.layerConfig)),
)

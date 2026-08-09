import { describe, expect } from "vitest"
import { it } from "@effect/vitest"
import { Effect, Exit, Option, Redacted } from "effect"
import {
  SimklClient,
  SimklClientIdRejectedError,
  SimklConflictError,
  SimklConfigurationError,
  SimklRateLimitExceededError,
  SimklServiceUnavailableError,
  SimklTransportError,
} from "../src/effect.js"

const baseConfig = {
  clientId: "test-client-id",
  appName: "simkl-tests",
  appVersion: "0.1.0",
} as const

describe("SimklClient", () => {
  it.effect("injects application identity and bearer authentication", () => {
    let capturedRequest: Request | undefined
    const fetch = async (request: Request): Promise<Response> => {
      capturedRequest = request
      return new Response(JSON.stringify({ title: "The Matrix", year: 1999 }), {
        headers: { "content-type": "application/json" },
      })
    }

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const result = yield* simkl.movies.details({ params: { path: { id: "5392" } } })
      const request = capturedRequest

      expect(result._tag).not.toBe("SimklRedirectResponse")
      expect(request).toBeDefined()

      if (request !== undefined) {
        const url = new URL(request.url)
        expect(url.origin).toBe("https://api.simkl.com")
        expect(url.pathname).toBe("/movies/5392")
        expect(url.searchParams.get("client_id")).toBe(baseConfig.clientId)
        expect(url.searchParams.get("app-name")).toBe(baseConfig.appName)
        expect(url.searchParams.get("app-version")).toBe(baseConfig.appVersion)
        expect(request.headers.get("user-agent")).toBe("simkl-tests/0.1.0")
        expect(request.headers.get("authorization")).toBe("Bearer test-access-token")
      }
    }).pipe(
      Effect.provide(
        SimklClient.Default({
          ...baseConfig,
          accessToken: Redacted.make("test-access-token"),
          fetch,
        }),
      ),
    )
  })

  it.effect("uses the CDN host without API credentials for static data", () => {
    let capturedRequest: Request | undefined
    const fetch = async (request: Request): Promise<Response> => {
      capturedRequest = request
      return new Response("[]", { headers: { "content-type": "application/json" } })
    }

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      yield* simkl.calendar.rolling({ params: { path: { type: "movie_release" } } })
      const request = capturedRequest
      expect(request).toBeDefined()

      if (request !== undefined) {
        const url = new URL(request.url)
        expect(url.origin).toBe("https://data.simkl.in")
        expect(url.pathname).toBe("/calendar/movie_release.json")
        expect(url.searchParams.has("client_id")).toBe(false)
        expect(request.headers.has("authorization")).toBe(false)
      }
    }).pipe(
      Effect.provide(
        SimklClient.Default({
          ...baseConfig,
          accessToken: Redacted.make("must-not-leak-to-cdn"),
          fetch,
        }),
      ),
    )
  })

  it.effect("returns pagination and rate-limit response metadata", () => {
    const fetch = async (): Promise<Response> =>
      new Response("[]", {
        headers: {
          "content-type": "application/json",
          "x-pagination-page": "2",
          "x-pagination-limit": "50",
          "x-pagination-item-count": "123",
          "x-pagination-page-count": "3",
          "x-ratelimit-limit": "1000",
          "x-ratelimit-remaining": "998",
          "x-ratelimit-reset": "1786244000",
        },
      })

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const result = yield* simkl.search.byText({
        params: { path: { type: "movie" }, query: { q: "matrix" } },
      })

      expect(Option.getOrElse(result.pagination.page, () => 0)).toBe(2)
      expect(Option.getOrElse(result.pagination.limit, () => 0)).toBe(50)
      expect(Option.getOrElse(result.pagination.itemCount, () => 0)).toBe(123)
      expect(Option.getOrElse(result.pagination.pageCount, () => 0)).toBe(3)
      expect(Option.getOrElse(result.rateLimit.remaining, () => 0)).toBe(998)
      expect(Option.getOrElse(result.rateLimit.resetAtEpochSeconds, () => 0)).toBe(1786244000)
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("maps a throttled response to a typed rate-limit error", () => {
    const fetch = async (): Promise<Response> =>
      new Response(JSON.stringify({ error: "rate_limit", code: 429 }), {
        status: 429,
        headers: {
          "content-type": "application/json",
          "retry-after": "7",
          "x-ratelimit-reset": "1786245000",
        },
      })

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const exit = yield* Effect.exit(simkl.changes.recent())

      expect(Exit.isFailure(exit)).toBe(true)
      if (Exit.isFailure(exit) && exit.cause._tag === "Fail") {
        expect(exit.cause.error).toBeInstanceOf(SimklRateLimitExceededError)
        if (exit.cause.error instanceof SimklRateLimitExceededError) {
          expect(Option.getOrElse(exit.cause.error.retryAfterSeconds, () => 0)).toBe(7)
          expect(Option.getOrElse(exit.cause.error.resetAtEpochSeconds, () => 0)).toBe(1786245000)
        }
      }
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("maps rejected client IDs to a dedicated error", () => {
    const fetch = async (): Promise<Response> =>
      new Response(JSON.stringify({ error: "client_id_failed", code: 412 }), {
        status: 412,
        headers: { "content-type": "application/json" },
      })

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const exit = yield* Effect.exit(simkl.movies.details({ params: { path: { id: "5392" } } }))

      expect(Exit.isFailure(exit)).toBe(true)
      if (Exit.isFailure(exit) && exit.cause._tag === "Fail") {
        expect(exit.cause.error).toBeInstanceOf(SimklClientIdRejectedError)
      }
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("maps conflicts without treating them as retryable transport failures", () => {
    const fetch = async (): Promise<Response> =>
      new Response(JSON.stringify({ error: "already_watched", watched_at: "2026-05-08T14:00:00Z" }), {
        status: 409,
        headers: { "content-type": "application/json" },
      })

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const exit = yield* Effect.exit(
        simkl.scrobble.stop({ body: { progress: 100, movie: { ids: { simkl: 5392 } } } }),
      )

      expect(Exit.isFailure(exit)).toBe(true)
      if (Exit.isFailure(exit) && exit.cause._tag === "Fail") {
        expect(exit.cause.error).toBeInstanceOf(SimklConflictError)
      }
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("preserves Retry-After on service-unavailable errors", () => {
    const fetch = async (): Promise<Response> =>
      new Response(JSON.stringify({ error: "unavailable", code: 503 }), {
        status: 503,
        headers: { "content-type": "application/json", "retry-after": "3" },
      })

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const exit = yield* Effect.exit(simkl.changes.recent())

      expect(Exit.isFailure(exit)).toBe(true)
      if (Exit.isFailure(exit) && exit.cause._tag === "Fail") {
        expect(exit.cause.error).toBeInstanceOf(SimklServiceUnavailableError)
        if (exit.cause.error instanceof SimklServiceUnavailableError) {
          expect(Option.getOrElse(exit.cause.error.retryAfterSeconds, () => 0)).toBe(3)
        }
      }
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("preserves manual redirect responses", () => {
    const fetch = async (): Promise<Response> =>
      new Response(null, {
        status: 302,
        headers: { location: "https://simkl.com/movies/5392" },
      })

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const result = yield* simkl.redirect.resolve({
        params: { query: { to: "simkl", type: "movie", tmdb: 603 } },
        redirect: "manual",
        parseAs: "text",
      })

      expect(result._tag).toBe("SimklRedirectResponse")
      if (result._tag === "SimklRedirectResponse") {
        expect(Option.getOrElse(result.location, () => "")).toBe("https://simkl.com/movies/5392")
      }
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("surfaces fetch failures through the Effect error channel", () => {
    const fetch = async (): Promise<Response> => {
      throw new TypeError("network unavailable")
    }

    return Effect.gen(function* () {
      const simkl = yield* SimklClient
      const exit = yield* Effect.exit(simkl.get("/changes"))

      expect(Exit.isFailure(exit)).toBe(true)
      if (Exit.isFailure(exit) && exit.cause._tag === "Fail") {
        expect(exit.cause.error).toBeInstanceOf(SimklTransportError)
      }
    }).pipe(Effect.provide(SimklClient.Default({ ...baseConfig, fetch })))
  })

  it.effect("rejects malformed app configuration before making a request", () =>
    Effect.gen(function* () {
      const exit = yield* Effect.exit(
        Effect.gen(function* () {
          const simkl = yield* SimklClient
          return yield* simkl.get("/changes")
        }).pipe(
          Effect.provide(
            SimklClient.Default({
              ...baseConfig,
              appName: "Not A Valid App Name",
              fetch: async () => new Response("[]"),
            }),
          ),
        ),
      )

      expect(Exit.isFailure(exit)).toBe(true)
      if (Exit.isFailure(exit) && exit.cause._tag === "Fail") {
        expect(exit.cause.error).toBeInstanceOf(SimklConfigurationError)
      }
    }),
  )
})

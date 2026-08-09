import { describe, expect, it } from "vitest"
import { MemoryCacheStore } from "@get-air/cache"
import { FunctionHttpTransport } from "@get-air/http"
import {
  Simkl,
  fanartUrl,
  isSimklError,
  posterUrl,
} from "../src/index.js"

const baseConfig = {
  clientId: "test-client-id",
  appName: "simkl-tests",
  appVersion: "0.1.0",
} as const

describe("Promise API", () => {
  it("uses plain inputs, Promises, and optional response metadata", async () => {
    let capturedRequest: Request | undefined
    const simkl = await Simkl.make({
      ...baseConfig,
      accessToken: "plain-access-token",
      fetch: async (request) => {
        capturedRequest = request
        return new Response(JSON.stringify({ title: "The Matrix", year: 1999 }), {
          headers: {
            "content-type": "application/json",
            "x-pagination-page": "2",
            "x-ratelimit-remaining": "998",
          },
        })
      },
    })

    const result = await simkl.movies.details({ params: { path: { id: "5392" } } })

    expect(result._tag).toBe("SimklResponse")
    expect(result.pagination.page).toBe(2)
    expect(result.rateLimit.remaining).toBe(998)
    expect(capturedRequest?.headers.get("authorization")).toBe("Bearer plain-access-token")
  })

  it("rejects with an ordinary tagged Error", async () => {
    const simkl = await Simkl.make({
      ...baseConfig,
      fetch: async () =>
        new Response(JSON.stringify({ error: "rate_limit" }), {
          status: 429,
          headers: { "content-type": "application/json", "retry-after": "7" },
        }),
    })

    try {
      await simkl.changes.recent()
      expect.fail("request should reject")
    } catch (error) {
      expect(isSimklError(error)).toBe(true)
      if (isSimklError(error)) {
        expect(error._tag).toBe("SimklRateLimitExceededError")
        expect(error.retryAfterSeconds).toBe(7)
      }
    }
  })

  it("uses nullable strings in image helpers", () => {
    expect(new URL(posterUrl(undefined, "c")).searchParams.get("url")).toBe(
      "https://simkl.in/poster_no_pic_c.png",
    )
    expect(new URL(fanartUrl("71/example", "d")).searchParams.get("url")).toBe(
      "https://simkl.in/fanart/71/example_d.jpg",
    )
  })

  it("accepts the shared HTTP transport and cache contracts", async () => {
    let requests = 0
    const transport = FunctionHttpTransport.from(async () => {
      requests += 1
      return new Response(JSON.stringify({ title: "The Matrix", year: 1999 }), {
        headers: {
          "cache-control": "public, max-age=60",
          "content-type": "application/json",
        },
      })
    })
    const simkl = await Simkl.make({
      ...baseConfig,
      transport,
      cache: new MemoryCacheStore(),
    })

    await simkl.movies.details({ params: { path: { id: "5392" } } })
    await simkl.movies.details({ params: { path: { id: "5392" } } })
    expect(requests).toBe(1)
  })
})

import { describe, expect, it } from "vitest"
import { Effect, Option } from "effect"
import {
  makeCachedFetch,
  Simkl,
  SimklPersistentCache,
  type SimklCacheStore,
} from "../src/effect.js"

class TestStore implements SimklCacheStore {
  readonly values = new Map<string, unknown>()
  saves = 0

  async get(key: string): Promise<unknown> {
    return this.values.get(key)
  }

  async set(key: string, value: unknown): Promise<void> {
    this.values.set(key, value)
  }

  async delete(key: string): Promise<boolean> {
    return this.values.delete(key)
  }

  async clear(): Promise<void> {
    this.values.clear()
  }

  async save(): Promise<void> {
    this.saves += 1
  }
}

describe("object-oriented client", () => {
  it("constructs a direct Simkl instance with an injected transport", async () => {
    let requests = 0
    const simkl = await Effect.runPromise(
      Simkl.make({
        clientId: "test-client-id",
        appName: "simkl-tests",
        appVersion: "0.1.0",
        fetch: async () => {
          requests += 1
          return new Response(JSON.stringify({ title: "The Matrix", year: 1999 }), {
            headers: { "content-type": "application/json" },
          })
        },
      }),
    )

    const response = await Effect.runPromise(
      simkl.movies.details({ params: { path: { id: "5392" } } }),
    )

    expect(response._tag).toBe("SimklResponse")
    expect(requests).toBe(1)
    expect(Option.isNone(simkl.cache)).toBe(true)
  })
})

describe("persistent fetch cache", () => {
  it("serves a fresh public GET from persistent storage", async () => {
    const store = new TestStore()
    let requests = 0
    const fetch = makeCachedFetch(
      async () => {
        requests += 1
        return new Response(JSON.stringify({ value: 42 }), {
          headers: {
            "cache-control": "public, max-age=60",
            "content-type": "application/json",
          },
        })
      },
      store,
    )
    const request = new Request("https://api.simkl.com/movies/5392")

    const first = await fetch(request)
    const second = await fetch(request)

    expect(await first.json()).toEqual({ value: 42 })
    expect(await second.json()).toEqual({ value: 42 })
    expect(second.headers.get("x-get-air-cache")).toBe("hit")
    expect(requests).toBe(1)
    expect(store.values.size).toBe(1)
    expect([...store.values.keys()][0]).not.toContain("api.simkl.com")
  })

  it("does not cache authenticated user-library routes by default", async () => {
    const store = new TestStore()
    let requests = 0
    const fetch = makeCachedFetch(
      async () => {
        requests += 1
        return new Response("{}", { headers: { "content-type": "application/json" } })
      },
      store,
    )
    const request = new Request("https://api.simkl.com/sync/activities", {
      headers: { authorization: "Bearer must-never-be-persisted" },
    })

    await fetch(request)
    await fetch(request)

    expect(requests).toBe(2)
    expect(store.values.size).toBe(0)
  })

  it("treats malformed entries and cache failures as misses", async () => {
    const store = new TestStore()
    let requests = 0
    const errors: string[] = []
    await store.set("unrelated", { invalid: true })
    store.get = async () => {
      throw new Error("store unavailable")
    }
    const fetch = makeCachedFetch(
      async () => {
        requests += 1
        return new Response("[]", { headers: { "content-type": "application/json" } })
      },
      store,
      { onCacheError: (error) => errors.push(error.message) },
    )

    const response = await fetch(new Request("https://data.simkl.in/calendar/movies.json"))

    expect(response.status).toBe(200)
    expect(requests).toBe(1)
    expect(errors).toContain("store unavailable")
  })

  it("exposes explicit clear and save controls", async () => {
    const store = new TestStore()
    const cache = new SimklPersistentCache(store)
    await store.set("entry", { value: 1 })

    await Effect.runPromise(cache.save())
    await Effect.runPromise(cache.clear())

    expect(store.saves).toBe(1)
    expect(store.values.size).toBe(0)
  })
})

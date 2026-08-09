import { describe, expect, it } from "vitest"
import { endpointCatalog, flattenEndpointCatalog } from "../src/Endpoints.js"
import { simklOperations } from "../src/generated/operations.js"

describe("endpoint catalog", () => {
  it("has one convenience method for every generated OpenAPI operation", () => {
    const expected = simklOperations
      .map(({ method, path }) => `${method} ${path}`)
      .sort()
    const actual = flattenEndpointCatalog()
      .map(({ method, path }) => `${method} ${path}`)
      .sort()

    expect(actual).toEqual(expected)
    expect(actual).toHaveLength(49)
  })

  it("keeps endpoint names grouped by user-facing domain", () => {
    expect(endpointCatalog.sync.activities).toEqual({ method: "get", path: "/sync/activities" })
    expect(endpointCatalog.scrobble.start).toEqual({ method: "post", path: "/scrobble/start" })
    expect(endpointCatalog.trending.combined).toEqual({
      method: "get",
      path: "/discover/trending/{file}.json",
    })
  })
})

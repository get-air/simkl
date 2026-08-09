import { describe, expect } from "vitest"
import { it } from "@effect/vitest"
import { Effect, Option } from "effect"
import {
  episodeImageUrl,
  fanartUrl,
  makePkcePair,
  posterFallbackUrl,
  posterUrl,
} from "../src/effect.js"

describe("Simkl image URLs", () => {
  it("builds documented poster, fanart, and episode image URLs", () => {
    const poster = new URL(posterUrl(Option.some("74/74415673dcdc9cdd"), "c"))
    const fanart = new URL(fanartUrl(Option.some("71/710408ec0a1bd207"), "d"))
    const episode = new URL(episodeImageUrl(Option.some("26/265319260301d2ee2"), "m"))

    expect(poster.searchParams.get("url")).toBe(
      "https://simkl.in/posters/74/74415673dcdc9cdd_c.webp",
    )
    expect(fanart.searchParams.get("url")).toBe(
      "https://simkl.in/fanart/71/710408ec0a1bd207_d.jpg",
    )
    expect(episode.searchParams.get("url")).toBe(
      "https://simkl.in/episodes/26/265319260301d2ee2_m.webp",
    )
    expect(poster.searchParams.get("q")).toBe("90")
  })

  it("uses the documented placeholders when an image is absent", () => {
    const fallback = new URL(posterUrl(Option.none(), "c"))
    const explicit = new URL(posterFallbackUrl("card-grey"))

    expect(fallback.searchParams.get("url")).toBe("https://simkl.in/poster_no_pic_c.png")
    expect(explicit.searchParams.get("url")).toBe("https://simkl.in/poster_no_pic_c_grey.png")
  })
})

describe("Simkl PKCE", () => {
  it.effect("generates an RFC 7636 S256 verifier and challenge", () =>
    Effect.gen(function* () {
      const pair = yield* makePkcePair()

      expect(pair.method).toBe("S256")
      expect(pair.verifier).toMatch(/^[A-Za-z0-9._~-]{43,128}$/u)
      expect(pair.challenge).toMatch(/^[A-Za-z0-9_-]+$/u)
      expect(pair.challenge).not.toContain("=")
    }),
  )
})

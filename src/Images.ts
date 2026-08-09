import { Option, Schema } from "effect"

export const PosterSize = Schema.Literal("w", "m", "ca", "c", "cm", "s")
export type PosterSize = typeof PosterSize.Type

export const FanartSize = Schema.Literal("medium", "mobile", "w", "d", "s48")
export type FanartSize = typeof FanartSize.Type

export const EpisodeImageSize = Schema.Literal("w", "c", "m")
export type EpisodeImageSize = typeof EpisodeImageSize.Type

export const PosterFallback = Schema.Literal("default", "card", "card-grey", "small")
export type PosterFallback = typeof PosterFallback.Type

export interface SimklImageOptions {
  readonly quality?: number
  readonly proxyUrl?: string
}

const FALLBACK_FILES: Readonly<Record<PosterFallback, string>> = {
  default: "poster_no_pic.png",
  card: "poster_no_pic_c.png",
  "card-grey": "poster_no_pic_c_grey.png",
  small: "poster_no_pic_s.png",
}

const proxied = (originUrl: string, options: SimklImageOptions): string => {
  const url = new URL(options.proxyUrl ?? "https://wsrv.nl/")
  url.searchParams.set("url", originUrl)
  url.searchParams.set("q", String(options.quality ?? 90))
  return url.toString()
}

export const posterFallbackUrl = (
  fallback: PosterFallback = "default",
  options: SimklImageOptions = {},
): string => proxied(`https://simkl.in/${FALLBACK_FILES[fallback]}`, options)

export const posterUrl = (
  path: Option.Option<string>,
  size: PosterSize = "m",
  options: SimklImageOptions = {},
): string =>
  Option.match(path, {
    onNone: () => posterFallbackUrl(size === "s" ? "small" : size === "c" ? "card" : "default", options),
    onSome: (value) => proxied(`https://simkl.in/posters/${value}_${size}.webp`, options),
  })

export const fanartUrl = (
  path: Option.Option<string>,
  size: FanartSize = "medium",
  options: SimklImageOptions = {},
): string =>
  Option.match(path, {
    onNone: () => posterFallbackUrl("default", options),
    onSome: (value) =>
      proxied(`https://simkl.in/fanart/${value}_${size}.${size === "d" ? "jpg" : "webp"}`, options),
  })

export const episodeImageUrl = (
  path: Option.Option<string>,
  size: EpisodeImageSize = "w",
  options: SimklImageOptions = {},
): string =>
  Option.match(path, {
    onNone: () => posterFallbackUrl("default", options),
    onSome: (value) => proxied(`https://simkl.in/episodes/${value}_${size}.webp`, options),
  })

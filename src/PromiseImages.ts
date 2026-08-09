export type PosterSize = "w" | "m" | "ca" | "c" | "cm" | "s"
export type FanartSize = "medium" | "mobile" | "w" | "d" | "s48"
export type EpisodeImageSize = "w" | "c" | "m"
export type PosterFallback = "default" | "card" | "card-grey" | "small"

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
  path: string | null | undefined,
  size: PosterSize = "m",
  options: SimklImageOptions = {},
): string =>
  path === null || path === undefined
    ? posterFallbackUrl(size === "s" ? "small" : size === "c" ? "card" : "default", options)
    : proxied(`https://simkl.in/posters/${path}_${size}.webp`, options)

export const fanartUrl = (
  path: string | null | undefined,
  size: FanartSize = "medium",
  options: SimklImageOptions = {},
): string =>
  path === null || path === undefined
    ? posterFallbackUrl("default", options)
    : proxied(`https://simkl.in/fanart/${path}_${size}.${size === "d" ? "jpg" : "webp"}`, options)

export const episodeImageUrl = (
  path: string | null | undefined,
  size: EpisodeImageSize = "w",
  options: SimklImageOptions = {},
): string =>
  path === null || path === undefined
    ? posterFallbackUrl("default", options)
    : proxied(`https://simkl.in/episodes/${path}_${size}.webp`, options)

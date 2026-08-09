/**
 * Generated from https://api.simkl.org/openapi.json.
 * Do not edit by hand; run `pnpm generate`.
 */
export interface paths {
    readonly "/anime/{id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Anime details
         * @description Full detail record for one anime — title, overview, year, runtime, network, status, genres, studios (list of `{id, name}`), related titles, ratings, posters, fanart, external IDs, alternate titles, trailers, episode count, AniDB-mapped TVDB seasons, user recommendations. The default response is already complete; no flags needed.
         *
         *     Responses are **Cloudflare-cached by Simkl ID**, so repeat lookups of popular titles are near-free. Parallel requests against this endpoint are explicitly allowed (see [Rate limits → Parallel requests](/resources/rate-limits#parallel-requests-when-allowed)).
         *
         *     **Cache invalidation is automatic.** When Simkl updates the underlying record (admin edits, automated metadata refresh, image swap, related-titles change, etc.), the corresponding Cloudflare cache entry is purged server-side. The next call to this endpoint returns the fresh data — there's no TTL to wait out and no client-side cache-busting needed. Your own app-level cache, if any, still has to be invalidated by your client.
         *
         *     Use a Simkl ID for the lookup. If you only have an external ID, resolve it via [`GET /redirect`](/api-reference/redirect) first.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-anime-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/anime/airing": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Anime airing today, tomorrow, or on a specific date
         * @description Currently airing anime — same data that powers the [Simkl anime calendar](https://simkl.com/anime/airing/). No `access_token` required.
         *
         *     Same shape and parameters as [`/tv/airing`](/api-reference/simkl/get-tv-airing) but for the anime catalog: each item includes an `anime_type` field (`tv`, `ona`, `ova`, `movie`, `special`, `music`), and the `episode` block omits `season` (anime numbering is single-season — AniDB sequential).
         *
         *     <Warning>
         *     **Prefer the cached calendar endpoints for high-traffic use cases.** `/anime/airing` is **uncached** — every request hits the origin. For widgets, mobile-app home screens, or anything that fetches this on app launch / wake / timer, use the CDN-cached [Calendar data files](/api-reference/calendar) on `data.simkl.in` — `/calendar/anime.json` (rolling window: yesterday + next 33 days) or `/calendar/{year}/{month}/anime.json` (monthly archive) serve the same per-day airing data, edge-cached so most requests don't even reach origin. Reserve `/anime/airing` for ad-hoc queries by a specific date that the calendar files don't pre-bake.
         *
         *     Both forms still need the standard URL params on every request — `client_id`, `app-name`, `app-version` (and the `User-Agent` header) — same as every other Simkl endpoint. See [Headers and required parameters](/conventions/headers).
         *     </Warning>
         *
         *     #### Query parameters
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `date` | `today` | `today`, `tomorrow`, or `DD-MM-YYYY`. Bogus values silently fall back to `today`. |
         *     | `sort` | `time` | `time`, `rank`, `popularity`. Bogus values silently fall back to `time`. |
         *
         *     #### Item shape
         *
         *     ```json
         *     {
         *       "title": "string",
         *       "year": "integer | null",
         *       "date": "ISO-8601 string with -05:00 offset | null",
         *       "poster": "string  (relative path; prepend https://simkl.in/posters/ + size)",
         *       "rank": "integer | null",
         *       "url": "string  (relative simkl.com URL)",
         *       "ids": {
         *         "simkl_id": "integer",
         *         "slug": "string"
         *       },
         *       "episode": {
         *         "episode": "integer",
         *         "url": "string"
         *       },
         *       "anime_type": "tv | ona | ova | movie | special | music"
         *     }
         *     ```
         *
         *     #### Nulls — what they mean
         *
         *     | Field | When null | Type |
         *     |---|---|---|
         *     | `date` | Catalog has no `Airs_Time` on file for this episode (older / low-data titles) | [Type 4](/conventions/null-values#type-4) |
         *     | `rank` | Item not yet ranked, or rank value >= 999999 sentinel | [Type 4](/conventions/null-values#type-4) |
         *     | `episode.season` | Always omitted on anime — single-season AniDB numbering. | [Type 2](/conventions/null-values#type-2) |
         *
         *     #### Error responses
         *
         *     | Status | When |
         *     |---|---|
         *     | `412 client_id_failed` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     No `400` — invalid `date`/`sort` values silently fall back to defaults. No `404` — empty result is `[]` with status `200`.
         *
         *     > For broader catalog browsing, see [Anime by genre](/api-reference/simkl/get-anime-genres).
         */
        readonly get: operations["get-anime-airing-date"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/anime/best/{filter}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Top-rated anime
         * @description Top-rated anime. Mirrors the [Simkl Best Anime](https://simkl.com/anime/best-anime/) pages. No `access_token` required.
         *
         *     Same behavior as [`/tv/best/{filter}`](/api-reference/simkl/get-best-tv) with one difference: items carry `ratings.mal` instead of `ratings.imdb`. Items do **not** carry `anime_type` here — for format-aware browsing use [`GET /anime/genres/...`](/api-reference/simkl/get-anime-genres).
         *
         *     Pick a bucket via the `{filter}` path segment:
         *
         *     | Filter | What you get |
         *     |---|---|
         *     | `all` | All-time top-rated. |
         *     | `year` | Top-rated for the current year. |
         *     | `month` | Top-rated for the current month. |
         *     | `voted` | Most-voted titles (sorted by total MAL votes). Items also include a `votes` count. |
         *     | `watched` | Most-watched this month. Items also include a `watched` count. |
         *
         *     Unknown filter values fall back to `all`.
         *
         *     Optionally narrow by `type=all`, `tv`, `movies`, `ovas`, `onas`, or `music`. Unknown values are ignored.
         *
         *     <Note>
         *     **60 items, no pagination.** The endpoint always returns up to 60 items in one call. The `page` and `limit` query parameters are accepted but ignored. For paginated browsing use [`GET /anime/genres/...`](/api-reference/simkl/get-anime-genres).
         *     </Note>
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     Unknown `filter` or `type` values silently fall back — no `400`. The endpoint never returns `404`.
         */
        readonly get: operations["get-best-anime"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/anime/episodes/{id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * List episodes for an anime
         * @description Returns the full episode list for a Simkl anime ID, including specials. For anime, season is omitted in regular episodes (anime is treated as a single canonical season per AniDB); specials use `type: "special"` and lack a `season`/`episode` pair.
         *
         *     #### Item shape
         *
         *     ```json
         *     {
         *       "title": "To You, in 2000 Years",
         *       "description": "...",
         *       "episode": 1,
         *       "type": "episode",
         *       "aired": true,
         *       "img": "https://wsrv.nl/?url=https://simkl.in/episodes/...&q=90",
         *       "date": "2013-04-07T00:00:00+09:00",
         *       "ids": {
         *         "simkl_id": 1010234
         *       },
         *       "tvdb": {
         *         "season": 1,
         *         "episode": 1
         *       }
         *     }
         *     ```
         *
         *     `tvdb.season` / `tvdb.episode` reflect the original TVDB numbering when AniDB mapping diverges.
         *
         *     Responses are **Cloudflare-cached by Simkl ID**, so repeat lookups of popular anime are near-free. Parallel requests against this endpoint are explicitly allowed (see [Rate limits → Parallel requests](/resources/rate-limits#parallel-requests-when-allowed)).
         *
         *     **Cache invalidation is automatic.** When Simkl updates the underlying episode list (new episode airs, airdate change, title edit, image swap, etc.), the corresponding Cloudflare cache entry is purged server-side. The next call returns the fresh data — there's no TTL to wait out. Your own app-level cache, if any, still has to be invalidated by your client.
         *
         *     Use the parent anime's Simkl ID. If you only have an external ID (MAL, AniDB, AniList, Kitsu, …), resolve it via [`GET /redirect`](/api-reference/redirect) first.
         *
         *     Errors: `400 empty_id` if `id` is missing.
         */
        readonly get: operations["get-anime-episodes-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/anime/genres/{genre}/{type}/{network}/{year}/{sort}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Anime by genre
         * @description <Warning>
         *     **Not for TV / console / 10-foot apps.** The V1 genre-browse endpoints return a thin per-item shape (`title`, `year`, `poster`, `ids`, `ratings`, `rank`). Building a TV-app grid that shows overview text, full ratings, networks, runtimes, recommendations, or trailers would force one per-item refetch against the detail endpoint per visible card. **Wait for the V2 Beta API**, which returns the richer per-item shape TV-app surfaces need in a single call. If you're targeting TV / console / streaming-box clients, please hold off integrating these endpoints.
         *     </Warning>
         *
         *     Browse anime filtered by genre, type, network, year, and sort order. Path is `/anime/genres/{genre}/{type}/{network}/{year}/{sort}` — all segments **required** (use `all` as the wildcard).
         *
         *     This is the **5-segment** variant (no `country` segment — anime is dominated by Japanese productions, country filtering isn't useful here).
         *
         *     | Path param | Values |
         *     |---|---|
         *     | `genre` | `all`, `action`, `adventure`, `comedy`, `drama`, `ecchi`, `educational`, `fantasy`, `gag-humor`, `gore`, `harem`, `historical`, `horror`, `idol`, `isekai`, `josei`, `kids`, `magic`, `martial-arts`, `mecha`, `military`, `music`, `mystery`, `mythology`, `parody`, `psychological`, `racing`, `reincarnation`, `romance`, `samurai`, `school`, `sci-fi`, `seinen`, `shoujo`, `shoujo-ai`, `shounen`, `shounen-ai`, `slice-of-life`, `space`, `sports`, `strategy-game`, `super-power`, `supernatural`, `thriller`, `vampire`, `yaoi`, `yuri` |
         *     | `type` | `all`, `tv`, `movies`, `ovas`, `onas`, `specials`, `music` |
         *     | `network` | `all` or a network slug (`tv-tokyo`, `crunchyroll`, …) |
         *     | `year` | `all`, single year, or decade |
         *     | `sort` | `popular-this-week`, `popular-this-month`, `popular-all-time`, `rank`, `release-date`, `voted`, `watched` |
         *
         *     Items carry an additional `anime_type` field (`tv` / `movie` / `ova` / `ona` / `special` / `music`).
         *
         *     #### Pagination
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `page` | `1` | Hard-capped server-side at `20`. Higher values clamp silently. |
         *     | `limit` | `60` | Hard-capped server-side at `60`. Higher values clamp silently. Returned `X-Pagination-Limit` reflects the clamped value. |
         *
         *     `X-Pagination-*` headers on every response — see [Pagination](/conventions/pagination).
         *
         *     #### Silent fallbacks
         *
         *     Bad path segments DO NOT return errors:
         *
         *     | Bad input | What happens |
         *     |---|---|
         *     | Unknown `genre` slug (`zzz`) | Top-level response is `null` (NOT `[]`). |
         *     | Unknown `year` (e.g. `zzz`) | Silently treated as `all` — full result set. |
         *     | Unknown `sort` (`zzzsortzzz`) | Silently treated as default sort order. |
         *     | Unknown `country` / `network` | Silently treated as `all`. |
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412 client_id_failed` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     No `400` or `404` — bad segments fall back silently or return `null`.
         */
        readonly get: operations["get-anime-genres"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/anime/premieres/{param}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Anime premieres (new + upcoming)
         * @description Anime premieres — recently aired or upcoming new anime. Mirrors the [Simkl Anime Premieres](https://simkl.com/anime/premieres/) page. No `access_token` required.
         *
         *     Pass `new` for anime that already aired (newest first), or `soon` for anime airing in the next few weeks (soonest first). Any path value other than `new` is treated as `soon`.
         *
         *     The two shapes differ slightly: items in the `new` response include `rank` and `ratings`; items in the `soon` response don't carry those fields at all (the title hasn't aired enough to be ranked or rated yet). Every item carries an `anime_type` field (`tv` / `ona` / `ova` / `movie` / `special` / `music`).
         *
         *     Same behavior as [`/tv/premieres`](/api-reference/simkl/get-tv-premieres) but **without the US/CA filter** — the anime catalog is served globally. Dates use a `+09:00` offset (Japan time).
         *
         *     #### Query parameters
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `type` | (any) | Optional. `all`, `tv`, `movies`, `ovas`, `onas`, or `music`. Anything else is ignored. |
         *     | `page` | `1` | 1 to 20. Higher values are reduced to 20. |
         *     | `limit` | `60` | 1 to 60. Higher values are reduced to 60. |
         *
         *     `X-Pagination-*` headers on every response — see [Pagination](/conventions/pagination).
         *
         *     The full per-item shape is in the **Response** panel on the right.
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     Bogus `param` or `type` values silently fall back — no `400`. The endpoint never returns `404`.
         */
        readonly get: operations["get-anime-premieres"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/calendar/{type}.json": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Calendar (rolling 33-day window)
         * @description Rolling **34-day calendar** of episode airings (TV / anime) or theatrical releases (movies): yesterday + the next ~33 days. The same data that powers the Simkl Calendar widget on simkl.com.
         *
         *     Use this for "what's airing now and next" UIs. For wider grid views (previous / current / next month), use the [monthly archive](/api-reference/calendar) variant instead.
         *
         *     **Update cadence:** regenerated every 6 hours by the build pipeline. **CDN cache TTL: 5 hours** (`Cache-Control: max-age=18000`). The Cloudflare edge ignores query strings — appending `?nocache=…` won't bust the cache. Use `If-None-Match: <ETag>` for `304 Not Modified` revalidation if you want to skip the body transfer.
         *
         *     Still send the standard URL params (`client_id`, `app-name`, `app-version`) and the `User-Agent` header on every request — same project-wide convention, even though `data.simkl.in` ignores them. See [Headers and required parameters](/conventions/headers).
         *
         *     #### Per-type variations
         *
         *     | File | Item shape |
         *     |---|---|
         *     | `/calendar/tv.json` | TV episode airings. Each item has `episode.season` + `episode.episode`. |
         *     | `/calendar/anime.json` | Anime episode airings. `episode.season` omitted (AniDB sequential numbering). `anime_type` present. |
         *     | `/calendar/movie_release.json` | Movie premieres. No `episode` block. |
         *
         *     #### Date conventions
         *
         *     | Field | Format | Meaning |
         *     |---|---|---|
         *     | `date` | ISO 8601 with TZ offset (e.g. `2026-05-16T00:00:00-05:00`) | The actual airing/release timestamp for the calendar entry. Use this for sorting and display. |
         *     | `release_date` | `YYYY-MM-DD` | The original premiere date of the title (not the per-episode date). |
         */
        readonly get: operations["get-calendar-rolling"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/calendar/{year}/{month}/{type}.json": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Calendar (monthly archive)
         * @description Per-month archive of TV episodes / anime episodes / movie releases. Use for **wider calendar grid views** (e.g. a 3-month strip showing previous / current / next month) and **historical lookups**.
         *
         *     **Update cadence:** the current month is regenerated every 6 hours; the previous 12 months every 24 hours; archives older than 12 months are immutable (rarely change). **CDN cache TTL: 5 hours** (same as the rolling file). The Cloudflare edge ignores query strings.
         *
         *     Same item shape as the [rolling-window file](/api-reference/calendar) — see that page for the per-type field tables and the `date` vs `release_date` distinction.
         *
         *     Still send the standard URL params (`client_id`, `app-name`, `app-version`) and the `User-Agent` header on every request — same project-wide convention, even though `data.simkl.in` ignores them. See [Headers and required parameters](/conventions/headers).
         *
         *     #### Path
         *
         *     `/calendar/{year}/{month}/{type}.json`
         *
         *     | Segment | Format | Notes |
         *     |---|---|---|
         *     | `year` | 4-digit integer | e.g. `2026`. |
         *     | `month` | 1–12 integer | **Bare integer, NO zero-padding.** `/calendar/2026/5/tv.json` works; `/calendar/2026/05/tv.json` returns **404**. Common gotcha for clients using `f"{month:02d}"` or `str(month).zfill(2)` — strip the padding before building the path. |
         *     | `type` | `tv` / `anime` / `movie_release` | Same enum as the rolling file. |
         */
        readonly get: operations["get-calendar-monthly"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/changes": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Recently changed catalog items
         * @description Returns Simkl catalog IDs whose metadata changed in the last **N** days, grouped by type. Use it to keep the items already on a user's watchlist fresh — when a show airs a new episode, an upcoming title starts airing, or a movie's metadata is updated, the corresponding ID appears here.
         *
         *     <Tip>
         *     **If all you need is "which episodes are airing soon?"** — use the [Calendar data files](/api-reference/calendar) on `data.simkl.in` instead. They're CDN-cached and give you every upcoming episode in a single fast call:
         *
         *     - **Rolling window** (`/calendar/{type}.json`) — yesterday + the next ~33 days. The default for "what's on now and next".
         *     - **Monthly archive** (`/calendar/{year}/{month}/{type}.json`) — fetch previous, current, and next month separately when you need a wider calendar grid view (e.g. a 3-month strip).
         *
         *     Reserve `/changes` for the wider job of tracking catalog metadata updates (status flips, ratings, posters, runtimes) on items already on the user's watchlist.
         *     </Tip>
         *
         *     #### How tracking apps use it
         *
         *     You already know which items the user is tracking from the [Sync guide](/guides/sync) loop ([`GET /sync/activities`](/api-reference/simkl/get-activities) + [`GET /sync/all-items`](/api-reference/simkl/get-all-items) with `date_from=`). That tells you when the **user** touched their lists. `/changes` is the complementary call — it tells you when **Simkl's catalog metadata** for any item moved, independent of whether the user touched their list. New episodes that just aired, a show whose status flipped from *upcoming* to *airing*, a movie whose runtime / poster / overview was updated.
         *
         *     #### When to actually call it
         *
         *     Treat it like Sync: **trigger on a user-visible event, never on a background timer.** The intended cadence is **at most once per day per user**, gated on a stored timestamp:
         *
         *     | Trigger | What to do |
         *     |---|---|
         *     | App launch / wake-from-background | If `now() − last_changes_poll ≥ 24 h`, run the loop below and save `now()` as `last_changes_poll`. If less than 24 h, skip — the 14-day response window means the same IDs will still be there tomorrow. |
         *     | Manual refresh button | Always allow — bypasses the 24 h gate so the user can force a check. |
         *     | Never | Background `setInterval` timers, per-user crons, real-time loops, polling on every screen transition. These will get the `client_id` rate-limited. |
         *
         *     #### The loop (when the trigger fires)
         *
         *     1. Call `/changes?date_from=<last_changes_poll>`. Narrow with `type=` to only the catalogs the user has items in (skip `anime` if the user has no anime, etc.).
         *     2. **Intersect in your client:** `{IDs the response returned} ∩ {IDs the user has on any watchlist}`. You already have the user's watchlist locally from the Sync loop — this is a Set lookup, ~microseconds.
         *     3. **Apply the skip rules below** to the intersection. Most items get dropped here — only the ones where new metadata is plausible survive.
         *     4. For each surviving ID, refetch the matching cached endpoint:
         *
         *     | Refetch for | Endpoint |
         *     |---|---|
         *     | Movie metadata (poster, overview, ratings, release date) | [`GET /movies/{id}`](/api-reference/simkl/get-movie) |
         *     | TV show metadata + new episode counts / status | [`GET /tv/{id}`](/api-reference/simkl/get-tv-show) and/or [`GET /tv/episodes/{id}`](/api-reference/simkl/get-tv-episodes) |
         *     | Anime metadata + new episodes | [`GET /anime/{id}`](/api-reference/simkl/get-anime) and/or [`GET /anime/episodes/{id}`](/api-reference/simkl/get-anime-episodes) |
         *
         *     The detail endpoints are edge-cached by Simkl ID, so popular titles come straight from Cloudflare without hitting origin. **When an item's metadata or episodes change, Simkl automatically purges its Cloudflare cache entry** — so a refetch right after `/changes` flagged the ID is guaranteed to return the fresh data, never a stale edge copy. After the refetch, save `now()` as `last_changes_poll`.
         *
         *     #### Skip rules — when not to refetch
         *
         *     **First, restrict the intersect to active lists.** Items on the user's `completed` and `dropped` lists are titles they're done with — there's no UX win in refreshing metadata for a show they're never opening again. Intersect `/changes` only against items on `watching`, `plantowatch`, and `hold` (plus their anime equivalents); drop the rest before you even consider a refetch.
         *
         *     After that filter, the remaining items still benefit from status-based throttling. Cache the last-known `status` (TV/anime) or release state (movies) for each item in the user's watchlist, and track the last time you refetched each item. Use the rules below — most items will sit in a state where new metadata is implausible.
         *
         *     | Last-known state | When to actually refetch |
         *     |---|---|
         *     | TV / anime, `status: airing` | Every time the ID appears in `/changes` — new episodes can drop any week. |
         *     | TV / anime, `status: tba` (upcoming) | Weekly — what matters is the moment the status flips to `airing` and the first real air date locks in. |
         *     | TV / anime, `status: ended`, ended **less than 30 days ago** | Every time the ID appears — late corrections to ratings / episode counts happen here. |
         *     | TV / anime, `status: ended`, ended **more than 30 days ago** | Skip. Refetch once a month at most. Metadata on a finished show is effectively frozen. |
         *     | Movie, released **less than 6 months ago** | Every time the ID appears — ratings / poster art / overview tend to churn early. |
         *     | Movie, released **more than 6 months ago** | Skip. Refetch quarterly at most. |
         *     | Movie, unreleased / `tba` | Weekly — you mostly care about the release-date update. |
         *
         *     The intersect + skip combination typically reduces a `/changes` response of tens of thousands of IDs down to a handful of detail-endpoint refetches per day per user — even for power users with very large libraries.
         *
         *     #### Query parameters
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `date_from` | 14 days ago | ISO date (e.g. `YYYY-MM-DD`). The server **clamps** to no older than 14 days ago — older values silently snap to the cap. Invalid values (e.g. `BOGUS`) silently fall back to the default. Future dates return `{}`. |
         *     | `type` | `anime,shows,movies` | CSV. Any combination of `anime`, `shows`, `movies`. Unknown values silently bucket as anime — keep the values in the listed set. Use it to skip catalogs the user doesn't have anything on. |
         *
         *     #### Response shape
         *
         *     An object with up to three keys (`movies`, `shows`, `anime`), each an array of integer Simkl IDs. **Keys are omitted when their bucket is empty.** If nothing changed in the window, the response is `{}` (an empty object, NOT `[]`).
         *
         *     ```json
         *     {
         *       "movies": [
         *         56145,
         *         1029384
         *       ],
         *       "shows": [
         *         17465,
         *         92834
         *       ],
         *       "anime": [
         *         39687
         *       ]
         *     }
         *     ```
         *
         *     IDs are returned in no particular order. Items modified in the **last 5 minutes are excluded** so partially-written records don't leak into the delta. **Each response contains at most 50,000 IDs** — if the catalog produces more (rare; only on very wide windows across all three types), narrow the call with `type=` to fit under the cap.
         */
        readonly get: operations["get-changes"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/discover/dvd/{file}.json": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * DVD releases (movies only)
         * @description Most-watched **DVD / Blu-ray releases**. Movies only. Mirrors the [Simkl DVD Releases](https://simkl.com/movies/dvd-releases/) page.
         *
         *     Items carry the standard trending fields plus `dvd_date` (physical release date) and `theater` (original theatrical date).
         *
         *     **Update cadence:** once per day. **CDN cache TTL: 1 hour.**
         *
         *     Still send the standard URL params (`client_id`, `app-name`, `app-version`) and the `User-Agent` header on every request. See [Headers and required parameters](/conventions/headers).
         *
         *     <Warning>
         *     **Attribution required.** See [Trending data files → Attribution](/api-reference/trending#linking-back-websites-only).
         *     </Warning>
         */
        readonly get: operations["get-trending-dvd"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/discover/trending/{file}.json": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Trending — combined (movies + tv + anime)
         * @description Single JSON file containing **all three categories** (movies + tv + anime) — top trending titles in one fetch. Use when you want to render a multi-category trending homepage in one round-trip.
         *
         *     **Update cadence:** `today_*` files refresh **hourly**; `week_*` and `month_*` files refresh **daily**. **CDN cache TTL: 1 hour** (`Cache-Control: max-age=3600`).
         *
         *     **Size variants:** `_100` returns the top 100 items per category (≈300 items total); `_500` returns the top 500 per category (≈1500 items total). Pick the smaller file unless your UI actually needs the long tail — the `_500` files are ~5× larger.
         *
         *     Still send the standard URL params (`client_id`, `app-name`, `app-version`) and the `User-Agent` header on every request — same project-wide convention, even though `data.simkl.in` ignores them. See [Headers and required parameters](/conventions/headers).
         *
         *     <Warning>
         *     **Attribution required.** When you display trending data, the section title must credit Simkl — e.g. "Simkl Trending Movies", "Trending on Simkl Today". See [Trending data files → Attribution](/api-reference/trending#linking-back-websites-only).
         *     </Warning>
         */
        readonly get: operations["get-trending-combined"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/discover/trending/{type}/{file}.json": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Trending — single category (movies / tv / anime)
         * @description Single-category trending file — a flat array (no per-category wrapping). Use when you only render one of movies / tv / anime — smaller payload than the [combined file](/api-reference/trending) variant.
         *
         *     **Update cadence:** same as the combined file. `today_*` hourly, `week_*` and `month_*` daily. **CDN cache TTL: 1 hour.**
         *
         *     Still send the standard URL params (`client_id`, `app-name`, `app-version`) and the `User-Agent` header on every request. See [Headers and required parameters](/conventions/headers).
         *
         *     <Warning>
         *     **Attribution required.** See [Trending data files → Attribution](/api-reference/trending#linking-back-websites-only).
         *     </Warning>
         */
        readonly get: operations["get-trending-by-type"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/movies/{id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Movie details
         * @description Full detail record for one movie — title, overview, year, runtime, country, language, certification, genres, director, ratings, posters, fanart, external IDs, alternate titles, release-date list per region, budget, revenue, trailers, similar-movie recommendations. The default response is already complete; no flags needed.
         *
         *     Responses are **Cloudflare-cached by Simkl ID**, so repeat lookups of popular titles are near-free. Parallel requests against this endpoint are explicitly allowed (see [Rate limits → Parallel requests](/resources/rate-limits#parallel-requests-when-allowed)).
         *
         *     **Cache invalidation is automatic.** When Simkl updates the underlying record (admin edits, automated metadata refresh, image swap, related-titles change, etc.), the corresponding Cloudflare cache entry is purged server-side. The next call to this endpoint returns the fresh data — there's no TTL to wait out and no client-side cache-busting needed. Your own app-level cache, if any, still has to be invalidated by your client.
         *
         *     Use a Simkl ID for the lookup. If you only have an external ID, resolve it via [`GET /redirect`](/api-reference/redirect) first.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-movies-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/movies/genres/{genre}/{type}/{country}/{year}/{sort}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Movies by genre
         * @description <Warning>
         *     **Not for TV / console / 10-foot apps.** The V1 genre-browse endpoints return a thin per-item shape (`title`, `year`, `poster`, `ids`, `ratings`, `rank`). Building a TV-app grid that shows overview text, full ratings, networks, runtimes, recommendations, or trailers would force one per-item refetch against the detail endpoint per visible card. **Wait for the V2 Beta API**, which returns the richer per-item shape TV-app surfaces need in a single call. If you're targeting TV / console / streaming-box clients, please hold off integrating these endpoints.
         *     </Warning>
         *
         *     Browse movies filtered by genre, country, year, and sort order. Path is `/movies/genres/{genre}/{type}/{country}/{year}/{sort}` — all segments **required** (use `all` as the wildcard).
         *
         *     The `type` segment is reserved — always pass the literal value `movies`.
         *
         *     | Path param | Values |
         *     |---|---|
         *     | `genre` | `all`, `action`, `adventure`, `animation`, `comedy`, `crime`, `documentary`, `drama`, `erotica`, `family`, `fantasy`, `history`, `horror`, `music`, `mystery`, `romance`, `science-fiction`, `thriller`, `tv-movie`, `war`, `western` |
         *     | `type` | `movies` (literal) |
         *     | `country` | `all` or ISO 3166-1 alpha-2 (`us`, `gb`, `jp`, …) |
         *     | `year` | `all`, single year (`2019`), or decade (`2010s`, `2000s`) |
         *     | `sort` | `popular-this-week`, `popular-this-month`, `popular-all-time`, `rank`, `release-date`, `voted`, `watched` |
         *
         *     Items always carry `ids.tmdb` — the discover query filters out movies without a TMDB-linked record.
         *
         *     #### Pagination
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `page` | `1` | Hard-capped server-side at `20`. Higher values clamp silently. |
         *     | `limit` | `60` | Hard-capped server-side at `60`. Higher values clamp silently. Returned `X-Pagination-Limit` reflects the clamped value. |
         *
         *     `X-Pagination-*` headers on every response — see [Pagination](/conventions/pagination).
         *
         *     #### Silent fallbacks
         *
         *     Bad path segments DO NOT return errors:
         *
         *     | Bad input | What happens |
         *     |---|---|
         *     | Unknown `genre` slug (`zzz`) | Top-level response is `null` (NOT `[]`). |
         *     | Unknown `year` (e.g. `zzz`) | Silently treated as `all` — full result set. |
         *     | Unknown `sort` (`zzzsortzzz`) | Silently treated as default sort order. |
         *     | Unknown `country` / `network` | Silently treated as `all`. |
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412 client_id_failed` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     No `400` or `404` — bad segments fall back silently or return `null`.
         */
        readonly get: operations["get-movies-genres"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/oauth/authorize": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Authorize a user
         * @description Step 1 of the OAuth 2.0 authorization-code flow. Redirect the user's browser to this URL on **simkl.com** (not api.simkl.com). Simkl shows a consent screen and, once the user approves, redirects to your `redirect_uri` with `?code=…`.
         *
         *     > ⚠️ **Do not use a WebView on mobile.** Use the system browser or a Custom Tab. WebViews are blocked for security reasons.
         *
         *     #### Parameters
         *
         *     | Param | Required | Notes |
         *     |---|---|---|
         *     | `response_type` | yes | Must be `code`. |
         *     | `client_id` | yes | Your app's `client_id`. |
         *     | `redirect_uri` | conditional | Required for confidential clients and for any app that has a redirect URI registered. Optional only when using **PKCE** *and* your app has no registered redirect URI — in that case Simkl completes the consent flow on simkl.com itself. When sent, must match the URL registered for the app **byte-for-byte**. |
         *     | `state` | no | Random string you generate; echoed back to your `redirect_uri` for **CSRF protection**. Strongly recommended. |
         *     | `code_challenge` | conditional | Required for **PKCE** (public clients without `client_secret`). Base64url-encoded SHA-256 of your `code_verifier`. See the [Public PKCE walkthrough](/api-reference/oauth-pkce). |
         *     | `code_challenge_method` | no | `S256` (default, recommended) or `plain`. Case-sensitive — lowercase variants are silently ignored and your token exchange will then fail with `Wrong Secret`. |
         *
         *     The user is redirected to:
         *
         *     ```
         *     YOUR_REDIRECT_URI?code=AUTHORIZATION_CODE&state=YOUR_STATE
         *     ```
         *
         *     Exchange the `code` for an `access_token` via [`POST /oauth/token`](/api-reference/simkl/exchange-token). Codes are short-lived; exchange immediately.
         *
         *     <CardGroup cols={2}>
         *       <Card title="OAuth 2.0 walkthrough" icon="lock" href="/api-reference/oauth" horizontal>
         *         Confidential-client (server-side) flow with `client_secret`.
         *       </Card>
         *       <Card title="Public PKCE walkthrough" icon="shield-keyhole" href="/api-reference/oauth-pkce" horizontal>
         *         Public-client (mobile / SPA / desktop) flow with `code_verifier` + `code_challenge`.
         *       </Card>
         *     </CardGroup>
         */
        readonly get: operations["get-oauth-authorize"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/oauth/pin": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Request a PIN code
         * @description Step 1 of the **PIN flow** (also called the device flow). Best for TVs, consoles, smart watches, CLI tools — anywhere typing a URL is hard. You don't need `client_secret` for this flow.
         *
         *     The response contains a 5-character `user_code` to display, a `verification_uri` for the user to visit, an `expires_in` lifetime (15 minutes), and an `interval` you must respect when polling (5 seconds).
         *
         *     #### Parameters
         *
         *     | Param | Required | Notes |
         *     |---|---|---|
         *     | `client_id` | yes | Sent as `?client_id=…` URL query parameter. The `simkl-api-key` header is also accepted but the URL-parameter form is preferred. |
         *     | `redirect` | no | URL the simkl.com/pin page sends the user to **after they approve**. Must match a URL pre-registered in your app's developer settings. Mostly relevant for browser-extension and web-flavoured PIN integrations. |
         *
         *     #### About the `device_code` response field
         *
         *     The response includes a `device_code` field whose value is the literal string `"DEVICE_CODE"` — it's a placeholder kept for compatibility with the OAuth 2.0 Device Authorization Grant response shape. Clients only need `user_code` (what you display, and what you poll on). You can ignore `device_code` entirely.
         *
         *     <Warning>
         *     **Not the RFC 8628 device flow.** Simkl's PIN flow is *conceptually* similar to [RFC 8628 (OAuth Device Authorization Grant)](https://datatracker.ietf.org/doc/html/rfc8628) but the wire format differs in several spots:
         *
         *     - `device_code` is a hardcoded placeholder, not a real opaque token.
         *     - Polling happens at `GET /oauth/pin/{user_code}` instead of `POST /oauth/token` with `grant_type=urn:ietf:params:oauth:grant-type:device_code`.
         *     - Pending poll responses are `{"result": "KO", "message": "Authorization pending"}` instead of `400 + {"error": "authorization_pending"}`.
         *
         *     Generic device-flow libraries (e.g. `openid-client` device-flow extension) won't work out of the box. Either write a custom client for the wire format above, or follow the [PIN flow walkthrough](/api-reference/pin) which uses the documented endpoints directly.
         *     </Warning>
         *
         *     <Card title="PIN flow walkthrough" icon="key" href="/api-reference/pin" horizontal>
         *      Device authorization for TVs, consoles, smart watches, and CLI tools — show a 5-character code, the user enters it at simkl.com/pin, the app polls for the access token.
         *     </Card>
         */
        readonly get: operations["get-oauth-pin"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/oauth/pin/{user_code}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Poll PIN code for the access token
         * @description Step 3 of the **PIN flow**. Poll this endpoint every `interval` seconds (returned in step 1, currently `5`) to learn whether the user has entered the code. **Stop polling when `expires_in` (currently `900` seconds) elapses** and prompt the user to restart.
         *
         *     #### Possible responses
         *
         *     | Body | Meaning |
         *     |---|---|
         *     | `{ "result": "OK", "access_token": "…" }` | User authorized. Save the token and stop polling. |
         *     | `{ "result": "KO", "message": "Authorization pending" }` | Keep polling at the returned `interval`. |
         *
         *     After receiving the `access_token`, send it as `Authorization: Bearer <token>` on every authenticated request.
         *
         *     <Note>
         *     **Polling a code that doesn't exist (anymore) returns a fresh init response.** If you keep polling after a successful authorization, the server has already deleted the original `user_code` row and this endpoint falls through to the *create-a-new-code* branch — you'll get back the same shape as `GET /oauth/pin` (with a brand-new `user_code` different from the one you polled). Treat any response that contains `device_code` as "the original code is gone" and stop polling. The same thing happens for any unknown `user_code` (typos, expired codes that have been garbage-collected).
         *     </Note>
         *
         *     <Card title="PIN flow walkthrough" icon="key" href="/api-reference/pin" horizontal>
         *      Device authorization for TVs, consoles, smart watches, and CLI tools — show a 5-character code, the user enters it at simkl.com/pin, the app polls for the access token.
         *     </Card>
         */
        readonly get: operations["get-oauth-pin-user-code"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/oauth/token": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Exchange an authorization code for an access token
         * @description Step 2 of OAuth 2.0. POST your authorization `code` here to receive an `access_token`. The success response carries `{access_token, token_type: "bearer", scope: "public", expires_in: 157680000}` — about 5 years. Save the token securely. **No refresh token is issued**; if a 401 arrives before that lifetime (user revoked from [Connected Apps](https://simkl.com/settings/connected-apps/)), send the user back through `/oauth/authorize` for a fresh consent.
         *
         *     #### Wire format
         *
         *     The endpoint accepts both `application/x-www-form-urlencoded` (the RFC 6749 §3.2 default that most OAuth libraries use) and `application/json` — pick whichever your HTTP client prefers. Client credentials can be sent in **either** the request body (`client_id` + `client_secret`) **or** the `Authorization: Basic <base64(client_id:client_secret)>` header (RFC 6749 §2.3.1). All four combinations are equivalent. **Off-the-shelf OAuth libraries work out-of-the-box** with default configuration; see [OAuth client libraries](/api-reference/oauth-libraries) for live-tested examples across every popular runtime.
         *
         *     Two flows share this endpoint, distinguished by which secret you send:
         *
         *     - **Confidential clients** (server-side web apps) send `client_secret` + `redirect_uri`.
         *     - **Public clients** (mobile, SPA, desktop, browser extensions) send `code_verifier` instead — no secret required. See the [Public PKCE walkthrough](/api-reference/oauth-pkce).
         *
         *     #### Body fields
         *
         *     | Field | Required | Notes |
         *     |---|---|---|
         *     | `grant_type` | yes | Must be `authorization_code`. |
         *     | `code` | yes | Authorization code returned to your `redirect_uri` (or, for PKCE-without-registered-URI, displayed on simkl.com). |
         *     | `client_id` | yes (in body or Basic Auth header) | Your app's `client_id`. |
         *     | `client_secret` | conditional | Confidential flow only. Mutually exclusive with `code_verifier`. May be sent in the body or in the `Authorization: Basic` header. |
         *     | `code_verifier` | conditional | PKCE flow only. The original verifier you generated locally; Simkl re-derives the challenge and matches it against what you sent on `/oauth/authorize`. |
         *     | `redirect_uri` | conditional | Required on the confidential flow (must match the URL registered for your app **byte-for-byte**). On PKCE, required only if you sent one to `/oauth/authorize` — and then it must match that one. |
         *
         *     #### Errors
         *
         *     All failures return JSON with an `error` field (and usually a `message` field too). 401 responses additionally carry an RFC 6750 §3 `WWW-Authenticate: Bearer realm="api.simkl.com", error="..."` header.
         *
         *     | Status | `error` | When |
         *     |---|---|---|
         *     | 403 | `empty_field` | A required body field is missing (`code`, `client_id`, `grant_type`, or both `client_secret`/`code_verifier`). |
         *     | 403 | `redirect_failed` | `redirect_uri` doesn't match the URL registered for the app. |
         *     | 401 | `secret_error` | Wrong `client_secret` (confidential flow) **or** PKCE verification failed (`message: "PKCE verification failed"`). |
         *     | 401 | `grant_error` | The `code` is invalid, expired, or already used. Codes are single-use — restart from `/oauth/authorize`. |
         *
         *     <CardGroup cols={2}>
         *       <Card title="OAuth 2.0 walkthrough" icon="lock" href="/api-reference/oauth" horizontal>
         *         Confidential-client (server-side) flow.
         *       </Card>
         *       <Card title="Public PKCE walkthrough" icon="shield-keyhole" href="/api-reference/oauth-pkce" horizontal>
         *         Public-client flow with `code_verifier`.
         *       </Card>
         *     </CardGroup>
         */
        readonly post: operations["post-oauth-token"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/ratings/{type}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Community ratings for items in the user's watchlist
         * @description <Note>
         *     **This endpoint returns Simkl's *community* ratings** (the public average + droprate + vote counts) for every item in the user's watchlist — not the user's own 1-10 scores. If you want **the user's own ratings**, every [`GET /sync/all-items`](/api-reference/simkl/get-all-items) response already carries `user_rating` (1-10 or `null`) per item — filter that client-side. For server-side filtering by score (e.g. "give me only items I rated 9 or 10"), see [`GET /sync/ratings/:type/:rating`](/api-reference/simkl/get-user-ratings).
         *     </Note>
         *
         *     Bulk Simkl-rating lookup for items across the user's watchlist. Useful for ranking the user's library against community ratings (e.g. "what's the highest-community-rated movie in my Plan-to-Watch?").
         *
         *     Returns an array of `{id, simkl: {rating, votes, droprate}}` for every item in the requested watchlist statuses. Pair with [`GET /movies/{id}`](/api-reference/simkl/get-movie) / [`GET /tv/{id}`](/api-reference/simkl/get-tv-show) / [`GET /anime/{id}`](/api-reference/simkl/get-anime) (Cloudflare-cached) when you need the full record for any individual item.
         *
         *     #### Path
         *
         *     | Segment | Values | Notes |
         *     |---|---|---|
         *     | `type`  | `movies`, `tv`, `anime`, `all` | Required. Use `/ratings/all` to get every type in one response. |
         *
         *     #### Query
         *
         *     | Param | Required | Notes |
         *     |---|---|---|
         *     | `user_watchlist` | yes | Comma-separated list of watchlist statuses to include. Any of `watching`, `plantowatch`, `hold`, `completed`, `dropped`. Use `1` (or any non-empty value) as a shorthand for "all statuses". Without this param the request silently falls through to a different code path and returns `200 null` — always supply it. |
         *     | `fields` | no | Comma-separated extra blocks to include alongside the default `simkl` block. See the *Fields values* table below. |
         *
         *     #### Fields values
         *
         *     | `fields` value | Adds |
         *     |---|---|
         *     | `simkl` *(default)* | `simkl: {rating, votes, droprate}` per item. |
         *     | `ext`               | `imdb: {rating, votes}` and/or `mal: {rating, votes, rank}` (only the providers Simkl has on file for the title). |
         *     | `rank`              | `rank` integer — Simkl's catalog rank for the item. |
         *     | `release_status`    | Human-readable release status (e.g. `Ended`, `Continuing`). |
         *     | `year`              | `release_year` integer. |
         *     | `link`              | Canonical Simkl URL for the item. |
         *
         *     Combine multiple with commas: `fields=simkl,ext,year,rank`. Unknown values (including `reactions` and `has_trailer`, which are valid on the hidden single-item rating endpoint but **not** here) are silently ignored.
         *
         *     #### Auth
         *
         *     Requires `Authorization: Bearer <access_token>` plus the standard `client_id` / `app-name` / `app-version` URL params.
         *
         *     For the user's **own** ratings (the 1-10 scores they've assigned), use [`GET /sync/ratings/:type/:rating`](/api-reference/simkl/get-user-ratings) instead — that's the user-rated-by-them endpoint, this one is community-rating-of-everything-in-their-list.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-ratings-type"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/redirect": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Resolve any ID and redirect to Simkl
         * @description A passive helper endpoint that **`301`-redirects** to a Simkl page (or an action) given any combination of IDs or a title.
         *
         *     It's designed for two situations:
         *
         *     1. **Linking to Simkl when you don't have the Simkl ID** — turn an IMDB / TMDB / TVDB / MAL / AniDB ID, or a title + year, into a clickable Simkl URL.
         *     2. **Getting the Simkl ID with minimal info** — the cheapest way to translate an external ID into a Simkl ID. **Read the `Location` response header** and parse the `simkl_id` out of the URL path — no JSON to parse.
         *
         *     > ⚠️ **Do not follow the 301.** Read the `Location` header directly. Use `curl -I`, `requests.get(..., allow_redirects=False)`, `fetch(..., { redirect: 'manual' })`, or your client's equivalent. The destination is a public-facing page (simkl.com HTML, YouTube, Twitter intent, or `/oauth/authorize`) and contains no API data — following the redirect wastes bandwidth and can break (CORS, auth, destination-host rate limits). This applies to **HTTP clients, scripts, automated tools, AI agents, and LLM-driven workflows alike**.
         *     >
         *     > **What to do next, after reading the `Location` header:**
         *     > - **If you only need the Simkl ID** — parse it out of the URL path (e.g. `https://simkl.com/tv/17465/...` → `17465`) and **stop**. Don't call anything else.
         *     > - **If you also need the full record** (title, overview, poster, fanart, ratings, trailers, etc.) — pass the parsed Simkl ID to the matching Cloudflare-cached detail endpoint: [`GET /movies/{id}`](/api-reference/simkl/get-movie), [`GET /tv/{id}`](/api-reference/simkl/get-tv-show), [`GET /anime/{id}`](/api-reference/simkl/get-anime), [`GET /tv/episodes/{id}`](/api-reference/simkl/get-tv-episodes), or [`GET /anime/episodes/{id}`](/api-reference/simkl/get-anime-episodes). Popular titles come straight from edge cache.
         *     >
         *     > Full reference table of stop-at-301 invocations for popular HTTP clients in the [Redirect overview](/api-reference/redirect#use-case-2).
         *
         *     Like every Simkl endpoint, requests must include the [required URL parameters](/conventions/headers#required-url-parameters) (`client_id`, `app-name`, `app-version`) and a `User-Agent` header. No `Authorization` token is needed except for `to=watched`, which signs the user in if they aren't already.
         *
         *     #### `to=` action modes
         *
         *     | Mode | What the redirect points at |
         *     |---|---|
         *     | `simkl` *(default)* | The matching Simkl page (`https://simkl.com/movies/{id}/{slug}`, `tv/...`, `anime/...`). |
         *     | `trailer` | The trailer URL (typically YouTube). |
         *     | `twitter` | A `twitter.com/intent/tweet` URL with the title and a Simkl link prefilled. |
         *     | `watched` | Marks the item watched on the user's account. If the user isn't signed in, Simkl redirects to `/oauth/authorize` first. |
         *
         *     #### Identifier parameters
         *
         *     Pass any combination — the more, the more accurate the match. Most can stand alone:
         *
         *     | Param | Notes |
         *     |---|---|
         *     | `simkl` | Simkl ID. |
         *     | `imdb` | IMDB ID, or a full IMDB URL. |
         *     | `tmdb` | TMDB ID. **Requires `type=movie` or `type=tv`** to disambiguate — TMDB has no anime type (anime shows are filed under `tv` on TMDB; Simkl routes them to its anime catalog automatically once resolved). |
         *     | `tvdb` | TVDB ID. |
         *     | `mal`, `anidb`, `anilist`, `kitsu`, `livechart`, `anisearch`, `animeplanet` | Anime-specific IDs. |
         *     | `crunchyroll` | Crunchyroll show or episode ID/slug. |
         *     | `netflix`, `hulu` | Streaming-service IDs (beta). |
         *     | `title`, `year` | Title-based fallback. Pair with `type` for best results. |
         *     | `season`, `episode` | Episode targeting (`season` defaults to `1`). Movies are ignored when either is set. |
         *     | `ep_title` | Episode title used in the tweet text when `to=twitter`. |
         *     | `type` | `movie`, `tv`, or `anime`. Required for `tmdb`; optional otherwise (`show` matches both `tv` and `anime`). |
         *
         *     #### Response
         *
         *     - Status: **`301 Moved Permanently`**
         *     - `Location`: the resolved URL (Simkl page, YouTube, Twitter intent, or the OAuth authorize page when `to=watched` and the user isn't signed in).
         *     - `Cache-Control: no-store` — never cache the redirect itself; cache the resolved URL on your side if you need to.
         *
         *     #### Why "lowest cost" for ID resolution
         *
         *     `GET /redirect?to=simkl&imdb=…` returns a `Location` header like `https://simkl.com/movies/472214/inception`. The number after `/movies/`, `/tv/`, or `/anime/` is the Simkl ID. Compared to `GET /search/id`:
         *
         *     - **No JSON parse** — read the `Location` header, regex out the ID.
         *     - **Tiny payload** — HTTP headers only, no response body.
         *
         *     Use this for "I have an IMDB ID, give me the Simkl ID" lookups when you don't need the rest of the media object yet.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["redirect"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/scrobble/checkin": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Check-in
         * @description A **fire-and-forget version of [`/scrobble/start`](/api-reference/simkl/scrobble-start)**. Same effect on the user's [dashboard](https://simkl.com/) — the title appears in the **"Watching now"** widget with an animated, runtime-extrapolated progress bar — but you don't need to follow up with `pause` / `stop` events. Simkl computes progress server-side from `(now − checkin time) ÷ runtime`; when that reaches 100%, the title is auto-marked watched.
         *
         *     > **Auto-completion timing:** Once the computed progress reaches 100%, marking the item as watched can take anywhere from **0 to 2 minutes**. Some check-ins finalize instantly; others sit at 100% briefly while the background worker picks them up. Don't treat the delay as a failure — if you need to know exactly when it lands, check [`GET /sync/activities`](/api-reference/simkl/get-activities) after the runtime expires; when the relevant `completed` / `watching` timestamp bumps, refresh via [`GET /sync/all-items/{type}/{status}?date_from=…`](/api-reference/simkl/get-all-items). That's the same incremental loop documented in the [Sync guide](/guides/sync) — no extra calls beyond what a normal sync would already do.
         *
         *     The user can browse and clean up active check-ins at the [Playback progress manager](https://simkl.com/my/history/playback-progress-manager/).
         *
         *     #### When to use checkin vs the start / pause / stop loop
         *
         *     | Situation | Use |
         *     |---|---|
         *     | You have real player events (play / pause / stop) and want exact progress | [`/scrobble/start`](/api-reference/simkl/scrobble-start) → [`/pause`](/api-reference/simkl/scrobble-pause) → [`/stop`](/api-reference/simkl/scrobble-stop) loop |
         *     | You can't reliably hook into pause / stop (some embedded players, casting flows, hardware AV-out, social "I'm watching this" buttons) | `checkin` |
         *     | You just want to record a watch after the fact, no live status | [`POST /sync/history`](/api-reference/simkl/add-to-history) |
         *
         *     #### Seek and scrub behavior
         *
         *     No progress to update — the user can scrub or seek freely after check-in. The server's runtime extrapolation doesn't track real player position, so a user who checks in and then walks away is also auto-marked watched at the calculated runtime expiry. That's a feature, not a bug, for fire-and-forget integrations.
         *
         *     > **Note:** A 20-second per-user lock collision returns HTTP `400` with `RATE_LIMIT`, not `429` — the lock failure is treated as a malformed request from a duplicate-fire client.
         *
         *     <Card title="Scrobble guide — full walkthrough" icon="play" href="/guides/scrobble" horizontal>
         *      Real-time playback tracking — `/start`, `/pause`, `/stop` lifecycle, paused-playback resumption across devices, when scrobble auto-completes, and the difference between `/scrobble/checkin` (fire-and-forget) and `/scrobble/start` (active tracking).
         *     </Card>
         *
         *     Alternative to `episode.season` + `episode.number`: pass `episode.ids` with `tvdb` or `anidb` to identify the exact episode by external episode ID. Useful for media-server integrations that have a TVDB or AniDB episode ID but not the season/number mapping. (Episode-level `imdb` and `tmdb` IDs are **not** accepted — those exist only at the show/movie level. Use the `show`/`anime` object's `ids` for those.) If both forms are sent, `episode.ids` takes precedence.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-scrobble-checkin"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/scrobble/pause": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Pause
         * @description Saves the current `progress` as a **resumable playback** that any signed-in device can fetch via [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions) and resume with [`/scrobble/start`](/api-reference/simkl/scrobble-start). This is how Simkl powers cross-device "Continue Watching." Does **not** mark the item watched. See the [Playback overview](/api-reference/playback) for retention rules and the user-facing manager.
         *
         *     The body shape is identical to [`/scrobble/start`](/api-reference/simkl/scrobble-start).
         *
         *     #### Seek and scrub behavior
         *
         *     The `progress` you send is whatever the playhead is at the moment of pause — it doesn't have to be larger than the prior `start`'s progress. A user who scrubs backward and pauses sends a smaller `progress`; that's correct and the server stores it. Don't call this endpoint on seek events themselves.
         *
         *     > **Note:** A 20-second per-user lock collision returns HTTP `400` with `RATE_LIMIT`, not `429` — the lock failure is treated as a malformed request from a duplicate-fire client.
         *
         *     <Card title="Scrobble guide — full walkthrough" icon="play" href="/guides/scrobble" horizontal>
         *      Real-time playback tracking — `/start`, `/pause`, `/stop` lifecycle, paused-playback resumption across devices, when scrobble auto-completes, and the difference between `/scrobble/checkin` (fire-and-forget) and `/scrobble/start` (active tracking).
         *     </Card>
         *
         *     Alternative to `episode.season` + `episode.number`: pass `episode.ids` with `tvdb` or `anidb` to identify the exact episode by external episode ID. Useful for Plex / media-server integrations that have a TVDB or AniDB episode ID but not the season/number mapping. (Episode-level `imdb` and `tmdb` IDs are **not** accepted — those exist only at the show/movie level. Use the `show`/`anime` object's `ids` for those.) If both forms are sent, `episode.ids` takes precedence.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-scrobble-pause"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/scrobble/start": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Start
         * @description Creates or replaces the user's active "watching now" session for the given item. Call this when playback begins, or to resume a previously paused session.
         *
         *     #### Body shape
         *
         *     Send `progress` plus exactly one of `movie`, `show`+`episode`, or `anime`+`episode`. See [Standard media objects](/conventions/standard-media-objects).
         *
         *     | Field | Type | Notes |
         *     |---|---|---|
         *     | `progress` | float | 0–100, max 2 decimals. Response normalizes to `75` not `75.00`. |
         *     | `movie` / `show` / `anime` | object | Title + year + ids. `simkl` ID alone is enough. |
         *     | `episode` | object | `season` + `number`, or `ids`. Required for shows/anime. |
         *
         *     #### Behavior
         *
         *     - Replaces any existing session for this item and clears prior pauses.
         *     - Auto-expires after the calculated remaining runtime.
         *     - If a previous start/checkin reached **≥ 80 %** before this call, it is **auto-scrobbled** (marked watched) before the new session starts.
         *     - Response shape: `id`, `action`, `progress`, plus the media object with `ids` (incl. external links Simkl knows about) and an `episode` block. For anime, the response includes both AniDB-canonical `season`/`number` and original `tvdb_season`/`tvdb_number`.
         *
         *     #### Seek and scrub behavior
         *
         *     Don't call `/scrobble/start` on a seek event. Only call it when playback actually begins or resumes (typically the player's `play` event). When a user scrubs to a different position before pressing play, just update your local progress; the eventual `play` event fires the call with the new value.
         *
         *     #### Errors
         *
         *     | Code | When |
         *     |---|---|
         *     | `400empty_field` | No `movie`, `show`, or `anime` in the body. |
         *     | `400RATE_LIMIT` | A 20-second per-user lock collision — another scrobble write for this user landed within the window. Note: HTTP `400`, **not** `429` — the lock failure is treated as a malformed request from a duplicate-fire client. |
         *     | `401user_token_failed` | Missing / invalid bearer token. |
         *     | `404id_err` | Item could not be matched. |
         *
         *     <Card title="Scrobble guide — full walkthrough" icon="play" href="/guides/scrobble" horizontal>
         *      Real-time playback tracking — `/start`, `/pause`, `/stop` lifecycle, paused-playback resumption across devices, when scrobble auto-completes, and the difference between `/scrobble/checkin` (fire-and-forget) and `/scrobble/start` (active tracking).
         *     </Card>
         *
         *     Alternative to `episode.season` + `episode.number`: pass `episode.ids` with `tvdb` or `anidb` to identify the exact episode by external episode ID. Useful for Plex / media-server integrations that have a TVDB or AniDB episode ID but not the season/number mapping. (Episode-level `imdb` and `tmdb` IDs are **not** accepted — those exist only at the show/movie level. Use the `show`/`anime` object's `ids` for those.) If both forms are sent, `episode.ids` takes precedence.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-scrobble-start"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/scrobble/stop": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Stop
         * @description Finalizes the user's playback session. The `action` field in the response tells you what Simkl did:
         *
         *     | `progress` | `action` | Result |
         *     |---|---|---|
         *     | **≥ 80** | `scrobble` | Item is marked watched. |
         *     | **< 80** | `pause` | Session is saved as a paused playback. |
         *
         *     When `progress < 80`, the session is kept as a **resumable playback**, retrievable cross-device via [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions). When `progress ≥ 80`, the item is marked watched and no playback is saved. See the [Playback overview](/api-reference/playback) for retention.
         *
         *     Body shape is identical to [`/scrobble/start`](/api-reference/simkl/scrobble-start).
         *
         *     #### Duplicate prevention
         *
         *     Stopping a session that's already been finalized within the past hour returns **`409 Conflict`** with `watched_at` and `expires_at` so you know when the prior scrobble expires:
         *
         *     ```json
         *     {
         *       "watched_at": "2024-05-01T18:00:00-05:00",
         *       "expires_at": "2024-05-01T19:00:00-05:00"
         *     }
         *     ```
         *
         *     #### Seek and scrub behavior
         *
         *     The ≥80% auto-scrobble rule applies to the `progress` you send with this call — not to anywhere the user temporarily scrubbed during playback. A user who scrubbed to 95% mid-watch but then rewinds and stops at 30% sends `progress: 30`, and the server stores `action: "pause"`. Only the value at the moment of `stop` matters.
         *
         *     > **Note:** A 20-second per-user lock collision returns HTTP `400` with `RATE_LIMIT`, not `429` — the lock failure is treated as a malformed request from a duplicate-fire client.
         *
         *     <Card title="Scrobble guide — full walkthrough" icon="play" href="/guides/scrobble" horizontal>
         *      Real-time playback tracking — `/start`, `/pause`, `/stop` lifecycle, paused-playback resumption across devices, when scrobble auto-completes, and the difference between `/scrobble/checkin` (fire-and-forget) and `/scrobble/start` (active tracking).
         *     </Card>
         *
         *     Alternative to `episode.season` + `episode.number`: pass `episode.ids` with `tvdb` or `anidb` to identify the exact episode by external episode ID. Useful for Plex / media-server integrations that have a TVDB or AniDB episode ID but not the season/number mapping. (Episode-level `imdb` and `tmdb` IDs are **not** accepted — those exist only at the show/movie level. Use the `show`/`anime` object's `ids` for those.) If both forms are sent, `episode.ids` takes precedence.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-scrobble-stop"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/search/{type}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Search by text query
         * @description Full-text search over the Simkl catalog. Pick a type (`movie`, `tv`, or `anime`) and pass a search term like `john wick` or `john wick 2014`.
         *
         *     <Note>
         *     **Heads up: `movie` becomes `"movies"` in the response.**
         *
         *     You call `/search/movie` (no `s`) but each item in the response has `endpoint_type: "movies"` (with an `s`). TV and anime don't change.
         *
         *     | You call | Each item's `endpoint_type` is |
         *     |---|---|
         *     | `/search/movie` | `"movies"` ← note the extra `s` |
         *     | `/search/tv` | `"tv"` |
         *     | `/search/anime` | `"anime"` |
         *
         *     Every item in a single response has the same `endpoint_type` — you never get a mixed list back.
         *     </Note>
         *
         *     #### Path parameter
         *
         *     | Param | Values |
         *     |---|---|
         *     | `type` | `movie`, `tv`, `anime` |
         *
         *     #### Query parameters
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `q` | — | **Required.** Text query (matches `title` and `all_titles[]`). For external-ID lookups (IMDb / TMDB / TVDB / etc.), use [`/redirect`](/api-reference/redirect) or [`/search/id`](/api-reference/simkl/search-by-id) instead. |
         *     | `page` | `1` | Hard-capped server-side at `20`. Higher values silently clamp. |
         *     | `limit` | `10` | Hard-capped server-side at `50`. Higher values silently clamp. |
         *     | `extended` | `simple` | `full` adds `all_titles[]`, `url`, `ep_count` (TV/anime), `rank` (nullable), `status` (TV/anime), and a `ratings` block. |
         *
         *     Returns paginated results with `X-Pagination-*` headers — see [Pagination](/conventions/pagination) for the standard paginator pattern.
         *
         *     #### Per-item fields by mode
         *
         *     | Field | `simple` | `extended=full` | Notes |
         *     |---|---|---|---|
         *     | `title` | ✓ | ✓ | Display title in the user's locale. |
         *     | `title_en` | — | — | **Anime only**, optional even on anime — only when an English-localized title is on file. |
         *     | `title_romaji` | anime only | anime only | **Anime only**, always present on anime items. Currently mirrors `title` for the romaji slot. |
         *     | `year` | ✓ | ✓ | Premiere year. |
         *     | `endpoint_type` | ✓ | ✓ | `"movies"` / `"tv"` / `"anime"`. Same value on every item in one response. |
         *     | `type` | anime only | anime only | **Anime only**: `tv`, `movie`, `ova`, `ona`, `special`, `music`. |
         *     | `poster` | ✓ | ✓ | Image path fragment — see [Image conventions](/conventions/images) for the full URL pattern (`https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`). |
         *     | `ids` | ✓ | ✓ | `{ simkl_id, slug, tmdb? }`. `tmdb` only present when a TMDB link is on file. |
         *     | `all_titles` | — | movies/anime | Aliases / localized variants. Anime sees the most entries. TV items typically don't carry this even on `extended=full`. |
         *     | `url` | — | ✓ | Relative simkl.com URL (with slug). |
         *     | `ep_count` | — | TV/anime | Total episode count when known. |
         *     | `rank` | — | ✓ | Simkl popularity rank. **Nullable** — see below. |
         *     | `status` | — | TV/anime | Closed enum: `tba`, `ended`, `airing`. |
         *     | `ratings.simkl` | — | ✓ | `{ rating, votes }` — only present when votes > 0. |
         *     | `ratings.imdb` | — | ✓ | `{ rating, votes }` — only present when an IMDb rating record exists. |
         *     | `ratings.mal` | — | anime only | `{ rating, votes, rank }` — anime only, only when a MAL record exists. |
         *
         *     #### Nulls — what they mean
         *
         *     | Field | When null | Type |
         *     |---|---|---|
         *     | `rank` | Item not yet ranked, or rank value ≥ 999999 sentinel | [Type 4](/conventions/null-values#type-4) |
         *     | `ep_count` | TV/anime item with no episode count on file yet | [Type 4](/conventions/null-values#type-4) |
         *     | `poster` | No poster image on file | [Type 4](/conventions/null-values#type-4) |
         *
         *     #### Error responses
         *
         *     | Status | When |
         *     |---|---|
         *     | `412 client_id_failed` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     No `400` — invalid `page` / `limit` silently clamp to the server caps. No `404` — empty result is `[]` with status `200`.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-search-type"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/search/file": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Find an item by file name
         * @description Identify a single video file the user just opened. Pass one filename and Simkl returns the matched movie, or the show + the specific episode the filename names. Built for desktop scrobblers and player overlays that need to recognize what the user is currently watching — apps that don't already have parsed metadata from a media server.
         *
         *     <Warning>
         *     **Not for library scraping.** Calling `/search/file` for every file in a user's library is against the rate limits and will get the integration throttled. If you already have a media server (Plex, Kodi, Jellyfin, Emby, …) it already has parsed metadata for every file — use that. This endpoint is for ad-hoc, one-file-at-a-time identification.
         *     </Warning>
         *
         *     The server normalizes the filename (release tags, resolution, codec markers, group names) and matches it against the Simkl catalog — so messy real-world filenames like `Stranger.Things.S01E03.1080p.WEB.x264-GROUP.mkv` work fine.
         *
         *     #### Body fields
         *
         *     | Field | Required | Notes |
         *     |---|---|---|
         *     | `file` | yes | The file name or `/path/to/folder/file.mkv`. The alias `File` (capital F) is also accepted for legacy clients. |
         *     | `part` | no | 1-based part index for multi-part files (`S01E01E02.mkv` is two episodes — pass `part: 2` for the second). Default `1`. |
         *     | `process` | no | Optional pre-processing hint forwarded to the parser. Most clients can omit. |
         *     | `hash` | no | Optional file hash for additional disambiguation. |
         *
         *     #### Response shape — discriminated by `type`
         *
         *     The top-level `type` field tells you which variant you got:
         *
         *     | `type` | When | Top-level blocks present |
         *     |---|---|---|
         *     | `"movie"` | Filename matched a movie | `movie` |
         *     | `"show"` | Filename matched a TV/anime show but no specific episode | `show` |
         *     | `"episode"` | Filename matched a TV/anime episode | `show` + `episode` |
         *
         *     Movies and shows carry an `ids` block populated by Simkl's link database — typically `simkl` + several external IDs (`imdb`, `tmdb`/`tmdbtv`, `tvdb`, anime sources like `mal` / `anidb` / `anilist` / `kitsu` / `crunchyroll`, plus slugs for Letterboxd / Trakt / TVDB). Anime episodes return as `type: "episode"` with the standard show+episode blocks — the file parser doesn't distinguish anime from TV at the top level.
         *
         *     #### Edge responses (status 200)
         *
         *     | Body | Meaning |
         *     |---|---|
         *     | `null` | Empty or malformed request body — no `file` field present. |
         *     | `[]` | Parser ran but couldn't match the filename to anything in the database. |
         *
         *     Both are 200 — there's no 404 or 400 for these cases. Treat both as "no match" in client code.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-search-file"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/search/id": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Find items by external ID
         * @description <Warning>
         *     **Resolving more than ~20 IDs in a loop? Stop — you're doing it wrong.**
         *
         *     A user's synced watchlist already carries every external ID (IMDB, TMDB, TVDB, MAL, and more) for every item they track. You do **not** need Simkl IDs to mark something watched, add it to a list, or scrobble it — send the external IDs you already have and Simkl matches them for you.
         *
         *     If you believe you genuinely need to batch-resolve IDs, [contact us on Discord](https://discord.gg/MJsWNE4) **first**. There's almost always a simpler path, and looping `/search/id` will hit rate limits fast.
         *     </Warning>
         *
         *     > ## ⚠️ Prefer [`GET /redirect`](/api-reference/redirect) + a cached detail endpoint over `/search/id` for almost every external-ID lookup
         *     >
         *     > The recommended two-step flow is materially cheaper, faster, and edge-cached:
         *     >
         *     > **Step 1 — Resolve the external ID to a Simkl ID.** Call [`GET /redirect?to=simkl&<external_id>=…`](/api-reference/simkl/redirect) and **read** (don't follow) the `Location` header. Parse the Simkl ID out of the URL path. No JSON body to download, no JSON to parse — just HTTP headers.
         *     >
         *     > **Step 2 — Fetch the full record from the cached detail endpoint.** Use the parsed Simkl ID with the matching:
         *     > - Movies → [`GET /movies/{simkl_id}`](/api-reference/simkl/get-movie)
         *     > - TV shows → [`GET /tv/{simkl_id}`](/api-reference/simkl/get-tv-show)
         *     > - Anime → [`GET /anime/{simkl_id}`](/api-reference/simkl/get-anime)
         *     > - Episode lists → [`GET /tv/episodes/{simkl_id}`](/api-reference/simkl/get-tv-episodes) or [`GET /anime/episodes/{simkl_id}`](/api-reference/simkl/get-anime-episodes)
         *     >
         *     > These detail endpoints are **Cloudflare-cached by Simkl ID** with **automatic server-side cache invalidation** on metadata updates. Popular titles come straight from the edge cache and cost almost nothing.
         *     >
         *     > **Why this beats `/search/id`:**
         *     > - `/redirect` returns just HTTP headers (no JSON body). `/search/id` returns JSON every call.
         *     > - The detail endpoints are Cloudflare-cached. `/search/id` is a search query that hits origin every time.
         *     > - Two requests both cheap > one request that always hits origin.
         *     > - Concurrent / parallel lookups against the cached detail endpoints are explicitly allowed (see [Rate limits → Parallel requests](/resources/rate-limits#parallel-requests-when-allowed)). `/search/id` should be called sequentially.
         *     >
         *     > **When `/search/id` is still the right call** (rare):
         *     > - You need the **legacy response shape** for a code path you can't change.
         *     > - You need a type-agnostic lookup that returns the `type` field upfront without parsing the `Location` URL.
         *
         *     ---
         *
         *     Look up Simkl records by any external ID — IMDB, TMDB, TVDB, MAL, AniDB, AniList, Kitsu, anisearch, anime-planet, livechart, letterboxd, Netflix, Trakt slug. Pass the ID as a query parameter (e.g. `?imdb=tt4574334`).
         *
         *     #### Response shape (per item)
         *
         *     ```json
         *     {
         *       "type": "anime",
         *       "title": "Attack on Titan",
         *       "poster": "39/396870bc78f2ba7e",
         *       "year": 2013,
         *       "status": "ended",
         *       "total_episodes": 75,
         *       "anime_type": "tv",
         *       "ids": {
         *         "simkl": 39687,
         *         "slug": "attack-on-titan"
         *       },
         *       "mal": {
         *         "id": 16498,
         *         "type": "tv"
         *       }
         *     }
         *     ```
         *
         *     `status` is one of `released`, `upcoming`, `ended`, `aired`, `tba`. `total_episodes` is omitted for movies.
         *
         *     <Card title="Redirect & deep-linking — recommended alternative" icon="bolt" href="/api-reference/redirect" horizontal>
         *      Full walkthrough of the two-step `/redirect` → cached detail endpoint flow, with the stop-at-301 reference table for popular HTTP clients and worked recipes in bash, JavaScript, and Python.
         *     </Card>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-search-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/search/random": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Random pick
         * @description Returns a random title — perfect for "What should I watch?" features, daily-pick widgets, or seeding recommendation flows. Optionally filter by type, genre, year range, rating, popularity rank, or streaming service availability.
         *
         *     #### Query / body parameters
         *
         *     All filters can be sent as either query parameters or a JSON body — both forms work. When `type` is omitted, the server picks one of `movie` / `tv` / `anime` at random first, then returns a random item from that domain.
         *
         *     | Param | Notes |
         *     |---|---|
         *     | `service` | `simkl` (default), `netflix`, `crunchy`, `hulu`. When set to anything but `simkl`, results are restricted to titles available on that service AND the response includes `{service}_id` + `{service}_url` (e.g. `netflix_id`, `netflix_url`). |
         *     | `type` | `movie`, `tv`, or `anime`. **Omit to let the server pick a random domain first.** |
         *     | `genre` | Comma-separated genre slugs (e.g. `action,thriller`). Genre slugs differ by type — see the per-type lists below. |
         *     | `country` | ISO 3166-1 alpha-2 country code (movies / TV). |
         *     | `year_from` | Default `1990`. |
         *     | `year_to` | Optional. |
         *     | `rank_limit` | Maximum rank to consider (lower = more popular). |
         *     | `rating_from` | Floor rating, 0–10. For TV / movies this filters on IMDb; for anime, on MAL. |
         *     | `rating_to` | Ceiling rating, 0–10. |
         *     | `limit` | Number of items, capped at `50`. **Single object when omitted; array when set.** |
         *
         *     #### Response shapes
         *
         *     | Shape | When |
         *     |---|---|
         *     | `{ simkl_id, simkl_url }` | `limit` omitted → single random item. |
         *     | `[{ simkl_id, simkl_url }, ...]` | `limit` set → array of up to `limit` items. |
         *     | `{ error: "not_found" }` | Filters matched nothing. Still status `200` (no 404). |
         *
         *     When `service != simkl` and a matching service link exists, the item gains `{service}_id` and `{service}_url`. When no link exists, the item still returns but without those extra keys.
         *
         *     #### Genre slugs by type
         *
         *     Slugs are lowercase with spaces normalized to hyphens.
         *
         *     **Movies** (20): action, adventure, animation, comedy, crime, documentary, drama, erotica, family, fantasy, history, horror, music, mystery, romance, science-fiction, thriller, tv-movie, war, western
         *
         *     **TV** (38): action, adventure, animation, awards-show, children, comedy, crime, documentary, drama, erotica, family, fantasy, food, game-show, history, home-and-garden, horror, indie, korean-drama, martial-arts, mini-series, musical, mystery, news, podcast, reality, romance, science-fiction, soap, special-interest, sport, suspense, talk-show, thriller, travel, video-game-play, war, western
         *
         *     **Anime** (46): action, adventure, comedy, drama, ecchi, educational, fantasy, gag-humor, gore, harem, historical, horror, idol, isekai, josei, kids, magic, martial-arts, mecha, military, music, mystery, mythology, parody, psychological, racing, reincarnation, romance, samurai, school, sci-fi, seinen, shoujo, shoujo-ai, shounen, shounen-ai, slice-of-life, space, sports, strategy-game, super-power, supernatural, thriller, vampire, yaoi, yuri
         */
        readonly post: operations["post-search-random"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/activities": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Get Last Activities
         * @description Returns the most recent update timestamps for each of the user's lists. **Always call this first** when syncing — compare against your last-saved timestamps and pull only the lists that have moved. This is the cheapest call in the API.
         *
         *     #### Top-level fields
         *
         *     | Field | Use |
         *     |---|---|
         *     | `all` | Latest update across every domain. Best first-level check. |
         *     | `settings.all` | Updates to account settings (name, time zone, …) at https://simkl.com/settings/. |
         *     | `tv_shows`, `anime`, `movies` | Per-domain timestamp groups. |
         *
         *     #### Per-domain timestamps
         *
         *     | Field | Meaning | Cheapest next call |
         *     |---|---|---|
         *     | `all` | Latest update in this domain. | — |
         *     | `rated_at` | A rating was added, changed, or removed. | [`GET /sync/ratings/{type}/{rating}`](/api-reference/simkl/get-user-ratings) with `date_from` — only the changed ratings. Walkthrough: [Phase 2 — Continuous sync](/guides/sync#phase-2-continuous-sync). |
         *     | `playback` | A paused playback was added, resumed, or cleared. | [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions) with `date_from` — only the changed sessions. |
         *     | `plantowatch`, `watching`, `completed`, `hold`, `dropped` | Items moved into/out of these lists, or episodes were marked watched/unwatched. | [`GET /sync/all-items/{type}/{status}`](/api-reference/simkl/get-all-items) with `date_from` and `extended=full` — full delta of modified items. Walkthrough: [Phase 2 — Continuous sync](/guides/sync#phase-2-continuous-sync). |
         *     | `removed_from_list` | Items were deleted from the library entirely. `date_from` **won't surface removals** — you can only detect them by diffing. | [`GET /sync/all-items/{type}/{status}`](/api-reference/simkl/get-all-items) with `extended=simkl_ids_only` — cheapest possible payload (just the IDs) — and diff against your local cache. Walkthrough: [Detecting deletions](/guides/sync#phase-2-continuous-sync). |
         *
         *     > Movies don't have `watching` or `hold` — movies are atomic, so those statuses don't apply.
         *
         *     #### Auto-move side effects
         *
         *     When a user **rates** an unrated item, Simkl auto-files it: movies → `Completed`, shows/anime → `Watching`. That auto-move bumps the corresponding list timestamp, so the rated item also appears in subsequent `/sync/all-itemsdate_from` queries.
         *
         *     #### Recommended sync loop
         *
         *     1. On first sync, store every timestamp returned and pull each list once with no `date_from`.
         *     2. Periodically poll this endpoint. If `all` hasn't changed, you're up to date.
         *     3. Otherwise, for each domain whose `all` moved, request only the lists whose per-list timestamp changed using `date_from` = your previously-saved value.
         *     4. Save the new timestamps and repeat.
         *
         *     #### Removal cascade
         *
         *     When `removed_from_list` moves, the user actively deleted items from their library. Refetch with `extended=simkl_ids_only` and diff against your local cache to detect deletions — `date_from` won't surface them. Also clear any local rating you stored for those items: Simkl wipes the rating when an item is removed, which is why removals can move both `removed_from_list` *and* `rated_at`.
         *
         *     <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *      Two-phase model (initial pull → activities-checked delta loop), `date_from` semantics, deletion reconciliation, edge cases, and reference implementations in Node and Python.
         *     </Card>
         */
        readonly get: operations["get-sync-activities"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/add-to-list": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Add to Watchlist
         * @description Move an item into one of the user's **Watchlist** statuses. The body's per-item `to` field selects the destination:
         *
         *     <Note>
         *     **Most apps prefer [`POST /sync/history`](/api-reference/simkl/add-to-history) for sync flows.** Use this endpoint (`/sync/add-to-list`) only when your app has explicit "Add to Plan to Watch" / "Move to Hold" UI buttons — i.e. setting watchlist status without recording a watch event. For backfill from another tracker, scrobbling, or marking-watched UI, send to `/sync/history` instead (which carries `status`, `rating`, `memo`, AND the watch event in one shape).
         *
         *     **Don't chain `/sync/history` then `/sync/add-to-list` — the history call already moves the item.** `POST /sync/history` automatically places (and re-classifies) the item on the right Watchlist based on the watch event. Read `added.statuses[].response.status` in the history response to see the resolved status — e.g. a `"completed"` write on a still-airing show is silently downgraded to `"watching"` and reflected there. A follow-up `/sync/add-to-list` call is redundant and may overwrite the server's smarter decision.
         *
         *     See the [Sync guide](/guides/sync) for the two-phase pull/delta pattern.
         *     </Note>
         *
         *     <Warning>
         *     **This endpoint does not save memos.** If you include a `memo` field per item, the request **succeeds** and the memo is **echoed back** in the response — but the value is not persisted; reading the item with `?memos=yes` afterwards returns `memo: {}`. To set or update a memo, send the item to [`POST /sync/history`](/api-reference/simkl/add-to-history) with `ids` + `status` + `memo`. `/sync/history` also auto-adds the item to the watchlist if it wasn't there yet, so a single call covers both "add the item" and "set the memo".
         *     </Warning>
         *
         *     | `to` value | Destination |
         *     |---|---|
         *     | `watching` | Currently watching. (For movies, automatically becomes `completed` since movies are atomic.) |
         *     | `plantowatch` | Plan to watch. |
         *     | `hold` | On hold. |
         *     | `dropped` | Dropped. |
         *     | `completed` | Completed. |
         *
         *     `to` is **per-item** (each entry in the array carries its own destination). The legacy top-level `to` shape is **not accepted** — the server returns `400 empty_field` (`Missed "to" parameter`) when `to` only appears at the top level.
         *
         *     <Tip>
         *     **You don't need a Simkl ID.** The server resolves any combination of identifiers via its internal Search — pass whatever IDs your app already has and skip the `/redirect` lookup step. Identifier slots accepted on each item:
         *
         *     | Slot | Notes |
         *     |---|---|
         *     | `ids.simkl` | Simkl internal ID. Always wins when present. |
         *     | `ids.imdb` | IMDb ID (e.g. `tt1375666`). Works for movies and shows. |
         *     | `ids.tmdb` | TMDB ID. Works for movies and shows. |
         *     | `ids.tvdb` | TVDB ID. Most-used canonical for TV in media-server stacks (Plex, Sonarr, Jellyfin, Kodi). |
         *     | `ids.mal` / `ids.anidb` / `ids.anilist` / `ids.kitsu` | Anime catalogs. Send any/all you have. |
         *     | `ids.slug` | URL slug — useful when you only have a Simkl-shaped link. |
         *     | `title` + `year` (no `ids` at all) | Text fallback. Fuzzy match; ambiguous titles may miss — inspect `not_found` in the response. |
         *
         *     **Send everything you have.** The server picks the first identifier that resolves and accepts the extras. This is the canonical shape for migrations from another tracker (Trakt → Simkl, IMDb-list import, Letterboxd export, etc.) — just forward whatever the source carried.
         *     </Tip>
         *
         *     ```json
         *     {
         *       "movies": [
         *         {
         *           "to": "completed",
         *           "title": "Inception",
         *           "year": 2010,
         *           "ids": {
         *             "simkl": 472214,
         *             "imdb": "tt1375666",
         *             "tmdb": "27205"
         *           }
         *         }
         *       ],
         *       "shows": [
         *         {
         *           "to": "watching",
         *           "title": "Game of Thrones",
         *           "year": 2011,
         *           "ids": {
         *             "simkl": 17465,
         *             "slug": "game-of-thrones",
         *             "imdb": "tt0944947",
         *             "tmdb": "1399",
         *             "tvdb": "121361"
         *           }
         *         }
         *       ]
         *     }
         *     ```
         *
         *     Optional per-item fields: `watched_at`, `added_at`.
         *
         *     <Warning>
         *     **To remove an item, use [`POST /sync/history/remove`](/api-reference/simkl/remove-from-history).** This endpoint operates on the Watchlist (the five statuses above); the canonical un-track / delete-from-list path is `/sync/history/remove`, which writes to the same backing store and returns the same kind of result envelope. A legacy `to: "remove"` value is accepted by this endpoint for backwards compatibility, but it is **undocumented** and should not be used in new integrations — Simkl reserves the right to change its behavior without notice.
         *     </Warning>
         *
         *     #### Response: `added` and `not_found`
         *
         *     The response always returns 201 (even on partial failures) with two arrays per media-type:
         *
         *     ```json
         *     {
         *      "added": {
         *      "movies": [{ "to": "completed", "ids": {...}, "type": "movie" }],
         *      "shows": [{ "to": "watching", "ids": {...}, "type": "show" }]
         *      },
         *      "not_found": {
         *      "movies": [{ "title": "Definitely Not A Real Movie", "year": 9999 }],
         *      "shows": []
         *      }
         *     }
         *     ```
         *
         *     Items the server's resolver matched land in `added`. Items it couldn't match (typos, fuzzy title misses, IDs not in Simkl's catalog yet) land in `not_found` — verbatim copies of the input so you can show "we couldn't add: …" in your UI. **Always inspect both arrays after a bulk call.**
         *
         *     Errors: `400 empty_field` if `to` is missing on an item; `400 wrong_parameter` if `to` is not one of the values above.
         *
         *     #### Silent `to` rewrites
         *
         *     The server may downgrade your requested `to` value when an item isn't in a state where that status applies:
         *
         *     - **Movies** with `to: "watching"` → silently rewritten to `completed` (movies are atomic; you can't "be watching" a movie).
         *     - **Shows** that aren't ready for `completed` (still airing, or pre-release) get rewritten to `watching` or `plantowatch` respectively, depending on whether any episode has aired.
         *
         *     The rewrites happen server-side; the consumer just sees the actual stored value in `added.<type>[i].to`. There is **no error code** surfaced for the rewrite — the only way to detect it is to compare the value you sent against the value that came back.
         *
         *     > Note: this endpoint operates on the Simkl **Watchlist** (the five canonical statuses above). Custom user-created lists will get their own API in a future release.
         *
         *     <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *      Two-phase model (initial pull → activities-checked delta loop), `date_from` semantics, deletion reconciliation, edge cases, and reference implementations in Node and Python.
         *     </Card>
         *
         *     **Anime titles:** can go in either the `anime[]` array OR the `shows[]` array — both are accepted. The server normalizes anime into the response's `shows` array with `"type": "show"` per-item, since anime are TV-like in the cross-catalog data model. AniDB-specific IDs (`mal`, `anidb`, `anilist`, `kitsu`) belong inside each item's `ids` object regardless of which array it lives in. See [Anime under shows[]](/conventions/standard-media-objects#anime).
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-sync-add-to-list"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/all-items/{type}/{status}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Get all items of one type in one status bucket
         * @description > ## ⚠️ For continuous sync, do NOT call `/sync/all-items` on a timer
         *     >
         *     > The correct loop, every time you want to check for changes:
         *     >
         *     > 1. **Call [`GET /sync/activities`](/api-reference/simkl/get-activities) first.** It returns a tiny JSON of `last-modified` timestamps per category — costs almost nothing.
         *     > 2. **Compare those timestamps to the ones you saved on your last sync.** If nothing changed, stop here. Do **not** call `/sync/all-items`.
         *     > 3. **Only if a timestamp changed**, call `/sync/all-items?date_from=<your-last-sync-timestamp>`. The `date_from` makes the server return only the small delta of items that actually changed, not the user's entire library.
         *     >
         *     > Polling `/sync/all-items` directly on a timer (without checking `/sync/activities` and without `date_from`) downloads the user's whole library every call. It overloads the API server and hurts every other client.
         *     >
         *     > **Apps that do this will have their `client_id` suspended.** No warning, no appeal — we see the traffic pattern and turn the key off.
         *     >
         *     > Read the [**Sync guide**](/guides/sync) end-to-end before shipping anything that calls this endpoint. The full two-phase model (initial full sync → activities-checked delta loop) is documented there with reference implementations in Node and Python.
         *
         *     <CardGroup cols={2}>
         *      <Card title="Sync guide" icon="arrows-rotate" href="/guides/sync">
         *      The two-phase model (initial pull → activities-checked delta loop), `date_from` semantics, deletion reconciliation, edge cases, and reference implementations in Node and Python. **Required reading** before shipping anything that polls this endpoint.
         *      </Card>
         *      <Card title="Rewatches guide" icon="rotate" href="/guides/rewatches">
         *      Session lifecycle (`active` / `completed` / `closed`), per-item rewatch fields, episode-level tracking, flag combinations for reading sessions back, and ready-made code for the UI patterns simkl.com uses on every detail page. Required if you set `?allow_rewatch=yes`.
         *      </Card>
         *     </CardGroup>
         *
         *     The single endpoint that powers watchlist reads. Both `{type}` and `{status}` are optional path segments, and any combination is valid:
         *
         *     | Path | Returns |
         *     | --- | --- |
         *     | `/sync/all-items` | Every type, every status. The full library. |
         *     | `/sync/all-items/{type}` | A single type (`shows`, `movies`, or `anime`), every status. |
         *     | `/sync/all-items/{type}/{status}` | One type, one status bucket. |
         *
         *     The response shape is the same across all three forms: a top-level object keyed by `shows`, `movies`, and `anime`. Filtered calls just include fewer top-level keys; an empty result returns `{}`. See [Per-endpoint shape matrix](/conventions/null-values#per-endpoint-shape-matrix).
         *
         *     Pair this endpoint with [`GET /sync/activities`](/api-reference/simkl/get-activities) and the `date_from` query parameter for incremental sync — see the [Sync guide](/guides/sync) for the two-phase model.
         *
         *     **Watchlist statuses by type:**
         *
         *     | Type | `watching` | `plantowatch` | `hold` | `dropped` | `completed` |
         *     |------|:-:|:-:|:-:|:-:|:-:|
         *     | `shows` | ✅ | ✅ | ✅ | ✅ | ✅ |
         *     | `anime` | ✅ | ✅ | ✅ | ✅ | ✅ |
         *     | `movies` | — | ✅ | — | ✅ | ✅ |
         *
         *     Movies skip `watching` and `hold` — see [Watchlist statuses](/conventions/list-statuses).
         *
         *     #### Useful query parameters
         *
         *     A quick map of the params below — see each parameter's full schema later on this page.
         *
         *     | Param | What it does |
         *     |---|---|
         *     | `date_from` | Required on every continuous-sync call. Returns only items modified since this ISO-8601 timestamp. |
         *     | `extended=simkl_ids_only` / `=ids_only` / `=full` / `=full_anime_seasons` | Controls response richness — from just `ids.simkl` (smallest) up to per-episode breakdowns. `=full` is **required** for `seasons[].episodes[]` and is the only value that adds `runtime`; it does **not** add `overview` / `fanart` / `genres` / `ratings` (use the detail endpoints for catalog metadata). Pair `=full` and `=full_anime_seasons` with `date_from` — they're significantly larger payloads. |
         *     | `include_all_episodes=yes` / `=original` | **Requires `extended=full`** (no effect on its own). Loads `seasons[].episodes[]` for items in `completed` and `dropped` too (which skip episode load by default). `yes` fills in virtual episode rows — stamped with the show's last-watched time — where per-episode data is missing; `original` returns only the episodes the user actually recorded, which can be fewer than `watched_episodes_count` for a show marked complete in one action. |
         *     | `episode_watched_at=yes` | Adds per-episode `watched_at` timestamps to every loaded episode. **Requires `extended=full`** — episodes must be loaded first, so on its own it does nothing. |
         *     | `episode_tvdb_id=yes` | Adds `ids.tvdb_id` per episode. |
         *     | `next_watch_info=yes` | On `watching` items with a next episode, attaches `next_to_watch_info` (`title`, `season`, `episode`, `date`). |
         *     | `memos=yes` | Includes the user's per-item `memo` object (`text` capped at 140 chars). |
         *     | `anime_type=movies` | Restrict the `anime` results to the anime-movie subtype. `movies` is the only accepted value — it's a subtype filter, not a full type selector. (The per-item `anime_type` **response** field still carries the full vocabulary: `tv`, `movie`, `ova`, `ona`, `special`, `music video`.) |
         *     | `language=en` | Force English titles instead of the user's profile language. |
         *     | `allow_rewatch=yes` | Synthesize one extra entry per rewatch session alongside the canonical row. **Simkl Pro / VIP only** — gate the flag on `account.type` from [`POST /users/settings`](/api-reference/simkl/get-user-settings) (cache it; refetch only when `activities.settings.all` bumps — see [Rewatches guide → Pro / VIP gate](/guides/rewatches)). Free-tier callers get a silent no-op that still consumes a rate-limit slot. See the [Rewatches guide](/guides/rewatches) for the full pattern. |
         *
         *     **Rewatches** (Simkl Pro / VIP). Without the flag, each item — movie, show, or anime — appears once in the response, reflecting the user's current watch state. Set `?allow_rewatch=yes` and any item with saved rewatch sessions appears multiple times: the normal entry, plus one extra entry per rewatch session. The extra entries carry `is_rewatch: true`, `rewatch_id`, `rewatch_status` (`active` / `completed` / `closed`), `last_watched_at`, and `watched_episodes_count`, so you can tell them apart from the main entry and from each other.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-sync-all-items-type-status"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/history": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Add to History
         * @description Record watch events. The unit is the **watch event** — adding "I watched The Walking Dead S01E01 at 8pm" — not list membership (use [`POST /sync/add-to-list`](/api-reference/simkl/add-to-list) for that, or set `status` per-item here to do both at once).
         *
         *     <Tip>
         *     **You don't need a Simkl ID.** Same as `/sync/add-to-list` — the server resolves any combination of identifiers (`imdb`, `tmdb`, `tvdb`, `mal`, `anidb`, `anilist`, `kitsu`) plus `title` + `year`. See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys) for the full list, and the [/sync/add-to-list ID-resolution table](/api-reference/simkl/add-to-list) for per-slot semantics.
         *     </Tip>
         *
         *     #### Granularity — when does the server expand "implicit all"?
         *
         *     The body shape determines whether you mark a single episode, a season, or a whole show.
         *
         *     **One movie** — single movie completion.
         *
         *     ```json
         *     { "movies": [{ "ids": {...} }] }
         *     ```
         *
         *     **Whole show** — every episode marked. *"I finished this whole series."* Send `status: "completed"` with no `seasons` / `episodes`.
         *
         *     ```json
         *     { "shows": [{ "ids": {...}, "status": "completed" }] }
         *     ```
         *
         *     **Whole season** — every episode of one season. *"I finished season 2."* Send `seasons[]` without an inner `episodes`.
         *
         *     ```json
         *     { "shows": [{ "ids": {...}, "seasons": [{ "number": 2 }] }] }
         *     ```
         *
         *     **Specific episodes only** — per-event scrobbling, manual tick-off.
         *
         *     ```json
         *     {
         *       "shows": [{
         *         "ids": {...},
         *         "seasons": [{
         *           "number": 1,
         *           "episodes": [{ "number": 1 }, { "number": 2 }]
         *         }]
         *       }]
         *     }
         *     ```
         *
         *     **Top-level `episodes[]` shorthand** — auto-wraps to `seasons: [{ number: 1, ... }]`. Useful for anime sequential numbering and single-season shows.
         *
         *     ```json
         *     { "shows": [{ "ids": {...}, "episodes": [{ "number": 1 }] }] }
         *     ```
         *
         *     The response always reports the actual count of episodes affected in `added.episodes`, so apps can verify the server expanded correctly.
         *
         *     #### Memo-only updates (and "add to watchlist + memo" in one call)
         *
         *     This endpoint is the **only way to set a memo on an item.** [`POST /sync/add-to-list`](/api-reference/simkl/add-to-list) accepts the `memo` field in the request body and echoes it back in the response, but **does not persist it** — silently discarded.
         *
         *     To set or update a memo without recording a watch event, send `ids` + `status` + `memo`:
         *
         *     ```json
         *     {
         *       "movies": [{
         *         "ids": { "simkl": 53536 },
         *         "status": "plantowatch",
         *         "memo": { "text": "Remind me why I added this", "is_private": true }
         *       }]
         *     }
         *     ```
         *
         *     Two behaviors worth knowing:
         *
         *     - **Memos attach to watchlist items only.** The item has to be in one of the five statuses (`watching` / `plantowatch` / `hold` / `dropped` / `completed`) for the memo to stick. Sending `status` makes this explicit.
         *     - **The endpoint auto-adds items.** If the item isn't on the user's watchlist yet, this same call creates the watchlist row at the specified `status` AND saves the memo in one shot. `added.movies` / `added.shows` reports the count of newly-added items (`0` when the item was already there and you only changed memo/status).
         *
         *     To read memos back, call `GET /sync/all-items?memos=yes` — see the [Sync guide](/guides/sync).
         *
         *     #### Per-item options
         *
         *     | Field | Type | Notes |
         *     |---|---|---|
         *     | `watched_at` | ISO-8601 string | Pin the watch event to a specific time. Defaults to request time. |
         *     | `added_at` | ISO-8601 string | Override when the item was added to the watchlist (rarely used outside backups). |
         *     | `status` | string | Set the watchlist status (`watching`/`plantowatch`/`hold`/`completed`/`dropped`) in the same call. Combine with `rating` to do "watched + rate + status" in one request. |
         *     | `rating` | int 1-10 | Rate the item alongside the watch event. Same effect as a separate `POST /sync/ratings` call. |
         *     | `memo` | `{ "text": string, "is_private": bool }` | User memo, max 140 chars. `is_private: false` shows the memo on the user's public profile + activity feed; `true` keeps it self-only. Read-back requires `/sync/all-items?memos=yes`. |
         *     | `is_rewatch` | bool | Force the rewatch path on this item even if the server can't auto-detect (used by backup/restore tools). Requires `?allow_rewatch=yes` query param to take effect. |
         *     | `use_tvdb_anime_seasons` | bool *(anime-only, optional)* | Default `false` (AniDB sequential — flat single-season). Set `true` to interpret `season`/`number` as TVDB per-season numbering. **Only needed when your source uses TVDB-style numbering AND the title is multi-season in TVDB** (e.g. Demon Slayer S2 Entertainment District). Single-season anime and AniDB-sequential inputs work without this flag. Use when syncing from Plex/Sonarr/Kodi/Jellyfin. |
         *
         *     #### Rewatches
         *
         *     Re-posting an already-watched episode is a **no-op by default** — the server detects the duplicate and skips. To insert a rewatch session, send `?allow_rewatch=yes` as a query parameter. The server then creates a separate rewatch row that doesn't double-count the original watch.
         *
         *     **Simkl Pro / VIP only.** Free-tier callers with `?allow_rewatch=yes` get a silent no-op (`added: { movies: 0, shows: 0, episodes: 0 }`) that still consumes a rate-limit slot. Check `account.type` from [`POST /users/settings`](/api-reference/simkl/get-user-settings) at sign-in and gate the flag on `"pro"` / `"vip"`. Cache the value; refetch only when `activities.settings.all` from [`GET /sync/activities`](/api-reference/simkl/get-activities) bumps. Full pattern in [Rewatches guide → Pro / VIP gate](/guides/rewatches).
         *
         *     For backup/restore tools that always want to insert (even when the auto-detect heuristic can't fire), set `is_rewatch: true` per-item AND pass the query param.
         *
         *     #### Response: `added` and `not_found`
         *
         *     ```json
         *     {
         *       "added": {
         *         "movies": <int count>,
         *         "shows": <int count>,
         *         "episodes": <int count>,
         *         "statuses": [
         *           {
         *             "request": { /* echo of input item, with type added *\/ },
         *             "response": {
         *               "status": "completed",
         *               "simkl_type": "tv" | "anime" | "movie",
         *               "anime_type": "tv" | "movie" | "ova" | null
         *             }
         *           }
         *         ]
         *       },
         *       "not_found": {
         *         "movies": [...],
         *         "shows": [...],
         *         "episodes": [...]
         *       }
         *     }
         *     ```
         *
         *     **`added.statuses[*].response.status`** is the **resolved Watchlist status** the server placed the item on — e.g. a `"completed"` write on a still-airing show is silently downgraded to `"watching"` and reflected here. **You don't need a follow-up [`POST /sync/add-to-list`](/api-reference/simkl/add-to-list)** — this call already moves the item; chaining would just overwrite the server's smarter decision.
         *
         *     **`added.statuses[*].response.simkl_type`** tells you which catalog the item resolved to (useful when you sent ambiguous IDs — TMDB IDs can be either movie or tv on Simkl). Always inspect to know what got created.
         *
         *     **`not_found`** carries the verbatim input for items the resolver couldn't match (typo, fuzzy-title miss, ID not in Simkl's catalog yet). Apps should:
         *
         *     - Show "we couldn't track: …" UI for these
         *     - Offer manual ID-entry fallback
         *     - Don't infer success from the 201 status alone — branch on `not_found.movies.length === 0 && not_found.shows.length === 0 && not_found.episodes.length === 0`
         *
         *     #### Errors
         *
         *     `400 empty_field` if a per-item required field is missing. `400 wrong_parameter` for invalid enum values. Empty body `{}` returns 201 with zero counts (NOT 400) — that's a known asymmetry vs `/scrobble/start` which 400s on empty body.
         *
         *     <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *      Initial-pull-then-delta-loop pattern, `date_from` semantics, deletion reconciliation, Trakt/Letterboxd migration recipes.
         *     </Card>
         *
         *     #### When to use `/sync/history` vs `/sync/add-to-list`
         *
         *     | Goal | Endpoint |
         *     |---|---|
         *     | User finished watching → mark watched + rate + memo | **`/sync/history`** (carries all three in one shape) |
         *     | User clicked "Add to Plan to Watch" button | **`/sync/add-to-list`** (status-only, no watch event) |
         *     | Backfill from Trakt/Letterboxd/IMDb (events with timestamps) | **`/sync/history`** with `watched_at` per item |
         *     | Bulk import a watchlist (no watch events) | **`/sync/add-to-list`** |
         *     | Remove an item from the user's library | **[`/sync/history/remove`](/api-reference/simkl/remove-from-history)** |
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-sync-history"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/history/remove": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Remove from History
         * @description Removes items from the user's watched history. **Body shape is identical to [`POST /sync/history`](/api-reference/simkl/add-to-history)** — the same `movies[]`, `shows[]`, and granularity rules apply.
         *
         *     #### Granularity
         *
         *     What you send determines what gets removed.
         *
         *     **Movie or show with no `seasons` and no `episodes`** — the item is **removed from the user's library entirely** (any watch history AND the watchlist entry). Equivalent to the user clicking "Remove from list" on the title page.
         *
         *     ```json
         *     { "shows": [{ "ids": {...} }] }
         *     ```
         *
         *     **Show with `seasons[]` entries that omit `episodes`** — every episode in those seasons is unmarked as watched. The show stays in the user's library.
         *
         *     ```json
         *     { "shows": [{ "ids": {...}, "seasons": [{ "number": 2 }] }] }
         *     ```
         *
         *     **Show with `seasons[].episodes[]`** — only the listed episodes are unmarked. The show stays in the user's library.
         *
         *     ```json
         *     {
         *       "shows": [{
         *         "ids": {...},
         *         "seasons": [{
         *           "number": 1,
         *           "episodes": [{ "number": 1 }, { "number": 2 }]
         *         }]
         *       }]
         *     }
         *     ```
         *
         *     **Show with top-level `episodes[]` shorthand** — treated as `seasons: [{ number: 1, episodes: [...] }]`. Convenient for single-season shows; otherwise prefer the explicit form.
         *
         *     ```json
         *     { "shows": [{ "ids": {...}, "episodes": [{ "number": 1 }] }] }
         *     ```
         *
         *     #### Response shape
         *
         *     Status: **201 Created**.
         *
         *     ```json
         *     {
         *       "deleted": {
         *         "movies":   <number of movies removed>,
         *         "shows":    <number of shows removed from library>,
         *         "episodes": <number of episodes unmarked>
         *       },
         *       "not_found": {
         *         "movies": [<items Simkl could not match>],
         *         "shows":  [<items Simkl could not match>]
         *       }
         *     }
         *     ```
         *
         *     **`not_found` only has `movies` and `shows`** — there's no `not_found.episodes` array even when you tried to remove specific episodes. If the parent show isn't matchable, the show object lands in `not_found.shows` and no episodes are touched. If the show is matchable but a specific episode number doesn't exist, the call still counts as success and `episodes` in `deleted` reflects only the episodes that were actually unmarked.
         *
         *     **Anime titles** go in `shows[]` (with anime-only IDs like `anidb` / `mal` / `anilist` inside each item's `ids` object). There is no top-level `anime[]` array on this endpoint — items sent under one are silently ignored. See [Anime under shows[]](/conventions/standard-media-objects#anime).
         *
         *     <CardGroup cols={2}>
         *       <Card title="POST /sync/history" icon="clock" href="/api-reference/simkl/add-to-history" horizontal>
         *         The mirror endpoint that adds history. Same body shape; this page is the removal side.
         *       </Card>
         *       <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *         Two-phase model (initial pull → activities-checked delta loop), deletion reconciliation, and reference implementations.
         *       </Card>
         *     </CardGroup>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-sync-history-remove"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/playback": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Get paused playback sessions for every type
         * @description Returns the user's paused playback sessions across all types (movies, shows, anime). For a single type see [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions).
         *
         *     Useful for "Continue Watching" rails that mix types.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-sync-playback-all"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/playback/{id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        readonly post?: never;
        /**
         * Delete Playback
         * @description Removes a saved playback session by its `id`. **HTTP method is `DELETE`** — using `POST` or `GET` against this URL will not delete and will instead hit the list handler. Get the IDs from [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions).
         *
         *     #### Possible responses
         *
         *     | Status | `error` | When |
         *     |---|---|---|
         *     | `204` | — | Session deleted. |
         *     | `404` | `empty` | The `id` is numeric but does not match any playback session for this user. |
         *     | `404` | `url_failed` | The `id` segment is missing, `0`, or non-numeric (e.g. `notanumber`, `abc123`). |
         *
         *     <Warning>
         *     **Use `DELETE` and pass a real positive integer id.** Calling `POST` or `GET /sync/playback/<id>` does **not** delete anything — non-`DELETE` requests to this URL return the user's paused-playback list instead, the same shape as [`GET /sync/playback`](/api-reference/simkl/get-playback-sessions). Always explicitly send `DELETE`, and pass an `id` you got from [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions). `DELETE /sync/playback/0`, `DELETE /sync/playback` (no id), and `DELETE /sync/playback/<non-numeric>` all return `404 url_failed`.
         *     </Warning>
         *
         *     <Card title="Scrobble guide — full walkthrough" icon="play" href="/guides/scrobble" horizontal>
         *      Real-time playback tracking — `/start`, `/pause`, `/stop` lifecycle, paused-playback resumption across devices, when scrobble auto-completes, and the difference between `/scrobble/checkin` (fire-and-forget) and `/scrobble/start` (active tracking).
         *     </Card>
         */
        readonly delete: operations["delete-sync-playback-id"];
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/playback/{type}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Get paused playback sessions for one type
         * @description Returns the user's saved paused playbacks — created by `/scrobble/pause` or `/scrobble/stop` with progress < 80%. The `{type}` segment is optional:
         *
         *     | Path | Returns |
         *     |---|---|
         *     | `GET /sync/playback` | All paused playbacks (episodes + movies). |
         *     | `GET /sync/playback/episodes` | TV/anime episode playbacks only. |
         *     | `GET /sync/playback/movies` | Movie playbacks only. |
         *
         *     The response shape is identical across the three forms; only the included items differ. Resume a session by calling [`/scrobble/start`](/api-reference/simkl/scrobble-start) with the same item.
         *
         *     #### Query parameters
         *
         *     | Param | Effect | Default |
         *     |---|---|---|
         *     | `date_from` | Only sessions with `paused_at >= date_from`. | — |
         *     | `date_to` | Only sessions with `paused_at < date_to`. | — |
         *     | `hide_watched` | Exclude items already watched after the pause was created. | `true` |
         *     | `limit` | Max items returned (1–10000). | `10000` |
         *
         *     #### Item shape
         *
         *     ```json
         *     {
         *       "id": 12345,
         *       "progress": 42.2,
         *       "paused_at": "2024-04-30T22:13:00Z",
         *       "type": "episode",
         *       "episode": {
         *         "season": 1,
         *         "number": 3,
         *         "title": "Chapter Three: Holly Jolly",
         *         "tvdb_season": 1,
         *         "tvdb_number": 3
         *       },
         *       "show": {
         *         "title": "Stranger Things",
         *         "year": 2016,
         *         "ids": {
         *           "simkl": 39687,
         *           "imdb": "tt4574334",
         *           "tvdb": 305288
         *         }
         *       }
         *     }
         *     ```
         *
         *     > Note: `progress` is a **percentage (0-100)** — same scale as the scrobble endpoints. The example values shown above (`75`, `45.5`, `42.2`) are real outputs from the API.
         *
         *     Members can browse and clean these up at [simkl.com/my/history/playback-progress-manager](https://simkl.com/my/history/playback-progress-manager/).
         *
         *     #### Retention by plan
         *
         *     - **Free** — 7 days · **PRO** — 30 days · **VIP** — 90 days
         *
         *     Sessions persist until they're manually removed via [`DELETE /sync/playback/{id}`](/api-reference/simkl/delete-playback), replaced by the next scrobble update on the same title, or aged out per the plan retention window above. They are not auto-deleted on `paused_at` expiry — you'll see the same session in the response indefinitely until one of those three things happens.
         *
         *     <Card title="Scrobble guide — full walkthrough" icon="play" href="/guides/scrobble" horizontal>
         *      Real-time playback tracking — `/start`, `/pause`, `/stop` lifecycle, paused-playback resumption across devices, when scrobble auto-completes, and the difference between `/scrobble/checkin` (fire-and-forget) and `/scrobble/start` (active tracking).
         *     </Card>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-sync-playback-type"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/ratings": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Add Ratings
         * @description Apply user ratings (1-10) to movies, shows, or anime. Same auth model and batching rules as the rest of the [Sync API](/guides/sync). To **read** ratings back, use [`GET /sync/ratings/:type/:rating`](/api-reference/simkl/get-user-ratings) — see **Read side** below.
         *
         *     #### Body shape
         *
         *     Top-level keys per media type, each carrying an array of items:
         *
         *     ```json
         *     {
         *       "movies": [
         *         {
         *           "rating": 8,
         *           "ids": {
         *             "simkl": 53536
         *           }
         *         }
         *       ],
         *       "shows": [
         *         {
         *           "rating": 9,
         *           "ids": {
         *             "tmdb": "1399"
         *           }
         *         }
         *       ],
         *       "anime": [
         *         {
         *           "rating": 10,
         *           "ids": {
         *             "mal": "11757"
         *           },
         *           "rated_at": "2026-05-15T20:00:00Z"
         *         }
         *       ]
         *     }
         *     ```
         *
         *     Per-item fields:
         *
         *     | Field      | Type    | Required | Notes |
         *     |---|---|---|---|
         *     | `rating`   | int 1-10 | yes | Out-of-range values (`0`, `11`, negatives) are **silently ignored** — see **Out-of-range** below. |
         *     | `ids`      | object  | yes | Any [supported ID](/conventions/standard-media-objects#supported-id-keys): `simkl`, `imdb`, `tmdb`, `tvdb`, `mal`, `anidb`, `anilist`, `kitsu`, `livechart`, `anisearch`, `animeplanet`. Plus optional `title`+`year` fallback. |
         *     | `rated_at` | ISO-8601 | no | Defaults to "now". Use to back-date imports from another tracker. |
         *
         *     Re-rating an item **overwrites** the prior value — no need to call `/sync/ratings/remove` first.
         *
         *     #### Auto-move side effect
         *
         *     Rating an item that's not yet on the user's list **auto-files it** based on airing status:
         *
         *     | Item kind                                                    | New status     |
         *     |---|---|
         *     | Released movie                                                | `completed`    |
         *     | Unreleased / upcoming movie                                   | `plantowatch`  |
         *     | Single-episode show                                           | `completed`    |
         *     | Multi-episode show or anime (any other case)                  | `watching`     |
         *
         *     The corresponding list timestamp on [`/sync/activities`](/api-reference/simkl/get-activities) bumps, so a rated item shows up in the next `date_from` delta even though the user only rated it. Treat the delta as authoritative.
         *
         *     #### Response (201 Created)
         *
         *     ```json
         *     {
         *       "added": {
         *         "movies": 1,
         *         "shows": 1,
         *         "statuses": [
         *           {
         *             "request": {
         *               "rating": 8,
         *               "ids": {
         *                 "simkl": 53536
         *               }
         *             },
         *             "response": {
         *               "status": "completed"
         *             }
         *           }
         *         ]
         *       },
         *       "not_found": {
         *         "movies": [],
         *         "shows": []
         *       }
         *     }
         *     ```
         *
         *     **`added.anime` does NOT exist.** Anime items are folded into the `shows` counter — apps must not look for a separate `anime` slot in `added` or `not_found`. If you need to know which items landed, walk `added.statuses[]` (the `request.ids` echo back what you sent).
         *
         *     `response.status` per item is the watchlist status the auto-move applied (`completed`, `watching`, `plantowatch`, etc.) — useful for updating local UI without a follow-up `/sync/activities` poll.
         *
         *     #### Out-of-range ratings
         *
         *     Any `rating` outside 1-10 (including `0`, `11`, `-1`, `100`) is **silently rejected** — the item lands in `not_found.<type>` and the HTTP status is still `201`. No `400` is returned; the rejection is reported in the response body, not the status code. **Clients must validate client-side**; never trust that a 2xx response means the rating was applied. Always inspect `added.statuses[]` (or `not_found`) to confirm.
         *
         *     #### Read side
         *
         *     `GET /sync/ratings` returns every rated item across all types in one response, keyed by media type:
         *
         *     ```json
         *     {
         *       "movies": [ { ..., "user_rating": 8, "user_rated_at": "2026-05-13T..." } ],
         *       "shows":  [ { ..., "user_rating": 9, ... } ],
         *       "anime":  [ { ..., "user_rating": 10, ... } ]
         *     }
         *     ```
         *
         *     Each item carries the standard watchlist record (status, episode counts, dates) plus `user_rating` (int 1-10 or `null`) and `user_rated_at` (ISO-8601 UTC or `null`).
         *
         *     Read ratings back with [`GET /sync/ratings/:type/:rating`](/api-reference/simkl/get-user-ratings). For **public catalog** ratings (the community average + IMDb/MAL score for any title, no token required), the rating data is in the per-title detail endpoints — [`GET /movies/:id`](/api-reference/simkl/get-movie), [`GET /tv/:id`](/api-reference/simkl/get-tv-show), [`GET /anime/:id`](/api-reference/simkl/get-anime) — under the `ratings` field. Resolve external IDs first via [`GET /redirect`](/api-reference/simkl/redirect).
         *
         *     #### Removing a rating
         *
         *     Use [`POST /sync/ratings/remove`](/api-reference/simkl/remove-ratings) with the same body shape minus the `rating` field (the value is ignored on remove). Removing the rating does **not** remove the item from the user's watchlist — only the score is cleared.
         *
         *     #### Rate alongside a watch event
         *
         *     If you're recording a watch event and want to attach a rating in the same call, use [`POST /sync/history`](/api-reference/simkl/add-to-history) — it accepts a `rating` field per item. One round-trip instead of two.
         *
         *     <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *       Two-phase model (initial pull -> activities-checked delta loop), `date_from` semantics, deletion reconciliation, edge cases, and reference implementations in Node and Python.
         *     </Card>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-sync-ratings"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/ratings/{type}/{rating}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Get the user's rated items, filtered by type and rating
         * @description Returns the items **the user has rated themselves** — filtered to one type (movies, shows, or anime) and one or more rating values.
         *
         *     #### Path parameters
         *
         *     | Segment | What to send |
         *     |---|---|
         *     | `type` | `movies`, `shows`, or `anime`. |
         *     | `rating` | A single value `1`–`10`, or a comma-separated list like `8,9,10`. |
         *
         *     Example: `GET /sync/ratings/movies/9,10` returns every movie the user rated 9 or 10.
         *
         *     #### Want every rated item in one type?
         *
         *     Pass the full list as a CSV: `GET /sync/ratings/movies/1,2,3,4,5,6,7,8,9,10`. The response then includes only items the user actually rated (any value from 1 to 10) and skips unrated library items.
         *
         *     #### Common query parameters
         *
         *     Same as [`GET /sync/all-items`](/api-reference/simkl/get-all-items): `extended`, `date_from`, `episode_watched_at`, `memos`, `language`. Use `date_from` after [`GET /sync/activities`](/api-reference/simkl/get-activities) tells you `rated_at` has bumped to pull only the newly-changed ratings.
         *
         *     <Note>
         *     **This is the user's own 1–10 scores — not the Simkl community average.** If you want Simkl's public ratings for items in the user's watchlist, use [`GET /ratings/{type}`](/api-reference/simkl/get-watchlist-ratings) instead.
         *     </Note>
         *
         *     <Note>
         *     **Already pulling the full library via [`GET /sync/all-items`](/api-reference/simkl/get-all-items)?** Each item there already carries `user_rating` (1–10 or `null`) and `user_rated_at`. Filter client-side with `item.user_rating === 9` instead of calling this endpoint. Use `/sync/ratings/{type}/{rating}` only when you want the server to do the filtering — typically the first load of a bulk-rating UI that just needs "all my 9s and 10s" without downloading the whole library.
         *     </Note>
         *
         *     #### Silent fallbacks (no errors)
         *
         *     The API is forgiving here and won't return a `400` when you pass something odd — it just returns an empty or unexpected result. Worth knowing so you don't think the user has no ratings when the URL was actually wrong:
         *
         *     | URL | What you get back |
         *     |---|---|
         *     | `/sync/ratings/tv_shows/9` (any unrecognized type word) | `200` with **cross-type** results at rating 9 — the type segment is silently ignored, not validated. The correct word is `shows`, not `tv_shows`. |
         *     | `/sync/ratings/movies/99` (out of range) | `200 {}` — the value is accepted but never matches any 1–10 rating. |
         *     | `/sync/ratings/movies` (rating segment omitted) | `200` with the user's **entire movie library**, including unrated items (each carries `user_rating: null`). Effectively the same as [`GET /sync/all-items/movies`](/api-reference/simkl/get-all-items) — prefer that route since it's the documented one. |
         *
         *     <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *      Two-phase model (initial pull → activities-checked delta loop), `date_from` semantics, deletion reconciliation, edge cases, and reference implementations in Node and Python.
         *     </Card>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-user-ratings"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/ratings/remove": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Remove Ratings
         * @description Clears the user's ratings on the listed items. **Body shape is identical to [`POST /sync/ratings`](/api-reference/simkl/add-ratings) minus the `rating` field** — the IDs alone are enough to identify which entries to un-rate.
         *
         *     <Note>
         *     **Removing a rating does NOT remove the item from the user's watchlist** — it only clears the rating value. The item keeps its watchlist status (`watching` / `completed` / etc.) and stays in the library. To remove an item from the user's library entirely, use [`POST /sync/history/remove`](/api-reference/simkl/remove-from-history).
         *     </Note>
         *
         *     #### Response shape
         *
         *     Status: **201 Created**.
         *
         *     ```json
         *     {
         *       "deleted": {
         *         "movies": <number of movies un-rated>,
         *         "shows":  <number of shows un-rated (anime included)>
         *       },
         *       "not_found": {
         *         "movies": [<items Simkl could not match>],
         *         "shows":  [<items Simkl could not match>]
         *       }
         *     }
         *     ```
         *
         *     **No `anime` key** — anime is folded under `shows` on both the request and response side, same as on [`POST /sync/ratings`](/api-reference/simkl/add-ratings). Send anime titles in `shows[]` with anime-only IDs (`mal`, `anidb`, `anilist`, `kitsu`) inside each item's `ids` object.
         *
         *     **`deleted` counts matched items**, not items that actually had a rating. If you send a movie that Simkl resolves to a canonical record but the user never rated it, that movie still counts in `deleted.movies`. The call is idempotent — sending the same body twice has the same end state on the second call as on the first.
         *
         *     <CardGroup cols={2}>
         *       <Card title="POST /sync/ratings" icon="star" href="/api-reference/simkl/add-ratings" horizontal>
         *         The mirror endpoint that sets ratings. Same body shape minus the `rating` field on each item.
         *       </Card>
         *       <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *         The two-phase sync model and how rating activity surfaces in `/sync/activities`.
         *       </Card>
         *     </CardGroup>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-sync-ratings-remove"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/sync/watched": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Look up watched status for items
         * @description POST an array of items you already know about; Simkl returns a parallel array telling you, **per item**, whether it's in the user's library, its current status, last-watched timestamp, and (optionally) per-episode breakdown.
         *
         *     Use this **only** when you don't already cache the user's full library locally — typical case is a media-server plugin or a deep-link landing page that needs to check "is this title in the user's tracker yet?" for a handful of specific titles, without syncing the whole library first.
         *
         *     > ⚠️ **Don't use this endpoint if your app already pulls [`GET /sync/all-items/{type}/{status}`](/api-reference/simkl/get-all-items).** The full-library response already contains the same per-item watch state, statuses, and last-watched timestamps that `/sync/watched` returns — your local cache has the answer. Calling both is wasted requests, counts twice against your rate-limit quota, and is one of the patterns that gets an app's `client_id` suspended. The correct loop for tracker apps that sync the full library is the two-phase model: full pull once, then `/sync/activities`-gated incremental refresh — see the [Sync guide](/guides/sync).
         *
         *     #### Item identification
         *
         *     Each input item carries one or more IDs. Simkl resolves to the canonical record before looking up watch state, so any of these work:
         *
         *     | ID style | Example |
         *     |---|---|
         *     | Simkl ID | `{ "ids": { "simkl": 2090 } }` |
         *     | IMDb / TMDB / TVDB / MAL / AniDB / AniList / Kitsu | `{ "ids": { "imdb": "tt1520211" } }` |
         *     | Title + year fallback | `{ "title": "Inception", "year": 2010 }` |
         *
         *     Pair `season` + `episode` on an item to ask 'has the user watched this specific episode?' instead of 'is this title in the library?'.
         *
         *     #### Query params
         *
         *     | Param | Effect |
         *     |---|---|
         *     | `extended=episodes` | Include per-episode breakdown (`seasons[].episodes[]` arrays) for shows/anime. **Limit: 100 items per call** when this is set — sending more triggers `400 max_items`. |
         *     | `extended=specials` | Include specials (season `0`). Only effective when combined with `episodes`. |
         *     | `extended=counters` | When sent **alone** (without `episodes`), the `seasons[]` array is included but its `episodes[]` arrays are omitted — useful when you only want totals without the per-episode payload. When sent **together with `episodes`**, the per-episode arrays are still included. |
         *
         *     Multiple values are comma-separated: `extended=episodes,specials`.
         *
         *     #### Response shape (per item)
         *
         *     The response is an array of the same length as the request, in the same order. Each entry echoes the input identifiers and adds:
         *
         *     | Field | When present | Notes |
         *     |---|---|---|
         *     | `result` | always | `true` if the user has watched (or is watching) this item. `false` if Simkl matched the IDs but the item isn't in the user's library. `"not_found"` if Simkl couldn't match the IDs at all — in this case only `result` is returned, no `simkl`/`list`/etc. |
         *     | `simkl` | when `result` ≠ `"not_found"` | Canonical Simkl ID. |
         *     | `list` | when matched | Current watchlist status (`watching`, `completed`, `plantowatch`, `hold`, `dropped`) or `null` if not in any list. |
         *     | `last_watched_at` | when matched | ISO-8601 timestamp of the most recent watch event, or `null` if never watched. |
         *     | `episodes_total` / `episodes_aired` / `episodes_to_be_aired` / `episodes_watched` | with `extended=episodes` or `extended=counters` (shows/anime only) | Aggregate counts across all seasons. |
         *     | `seasons[]` | with `extended=episodes` or `extended=counters` (shows/anime only) | Per-season `{number, episodes_total, episodes_aired, episodes_to_be_aired, episodes_watched}`. With `extended=episodes` alone, each season also includes an `episodes[]` array (per-episode `{number, watched, aired, last_watched_at}`). With `extended=counters` alone, `episodes[]` is omitted. |
         *
         *     **Empty body quirk.** Sending an empty array `[]` returns the literal `null` (not `[]`). Treat both as 'no items to check'.
         *
         *     #### Errors
         *
         *     | Status | `error` | When |
         *     |---|---|---|
         *     | 400 | `max_items` | More than 100 items in a single call when `extended=episodes` (or any other `extended` value that triggers per-episode loading) is set. |
         *
         *     <Card title="Sync guide — full walkthrough" icon="arrows-rotate" href="/guides/sync" horizontal>
         *      Two-phase model (initial pull → activities-checked delta loop), `date_from` semantics, when to use `/sync/watched` vs `/sync/all-items`, and reference implementations.
         *     </Card>
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly post: operations["post-sync-watched"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/tv/{id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * TV show details
         * @description Full detail record for one TV show — title, overview, year, runtime, country, certification, network, genres, status, first/last-aired dates, total episodes, airs schedule, ratings, posters, fanart, external IDs, trailers, user recommendations. The default response is already complete; no flags needed.
         *
         *     Responses are **Cloudflare-cached by Simkl ID**, so repeat lookups of popular titles are near-free. Parallel requests against this endpoint are explicitly allowed (see [Rate limits → Parallel requests](/resources/rate-limits#parallel-requests-when-allowed)).
         *
         *     **Cache invalidation is automatic.** When Simkl updates the underlying record (admin edits, automated metadata refresh, image swap, related-titles change, etc.), the corresponding Cloudflare cache entry is purged server-side. The next call to this endpoint returns the fresh data — there's no TTL to wait out and no client-side cache-busting needed. Your own app-level cache, if any, still has to be invalidated by your client.
         *
         *     Use a Simkl ID for the lookup. If you only have an external ID, resolve it via [`GET /redirect`](/api-reference/redirect) first.
         *
         *     <Tip>
         *     **Which IDs can I send/expect?** All accepted input identifiers and the keys you'll see echoed back in responses are listed at [**Standard media objects → Supported ID keys**](/conventions/standard-media-objects#supported-id-keys). Send every ID you have on writes — Simkl picks the first that resolves and ignores the rest. Reminder: `slug` is **response-only** (never send it on a request).
         *     </Tip>
         */
        readonly get: operations["get-tv-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/tv/airing": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * TV shows airing today, tomorrow, or on a specific date
         * @description Currently airing TV shows — same data that powers the [Simkl TV calendar](https://simkl.com/tv/airing/). No `access_token` required.
         *
         *     Same shape and parameters as [`/anime/airing`](/api-reference/simkl/get-anime-airing) but for the TV catalog: no `anime_type` field, and the per-item `episode` block includes a `season` integer.
         *
         *     <Warning>
         *     **Prefer the cached calendar endpoints for high-traffic use cases.** `/tv/airing` is **uncached** — every request hits the origin. For widgets, mobile-app home screens, or anything that fetches this on app launch / wake / timer, use the CDN-cached [Calendar data files](/api-reference/calendar) on `data.simkl.in` instead — both the rolling-window `/calendar/{type}.json` (yesterday + next 33 days) and the monthly archive `/calendar/{year}/{month}/{type}.json` serve the same per-day airing data, edge-cached so most requests don't even reach origin. Reserve `/tv/airing` for ad-hoc queries by a specific date that the calendar files don't pre-bake.
         *
         *     Both forms still need the standard URL params on every request — `client_id`, `app-name`, `app-version` (and the `User-Agent` header) — same as every other Simkl endpoint. See [Headers and required parameters](/conventions/headers).
         *     </Warning>
         *
         *     #### Query parameters
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `date` | `today` | `today`, `tomorrow`, or `DD-MM-YYYY`. Bogus values silently fall back to `today`. |
         *     | `sort` | `time` | `time`, `rank`, `popularity`. Bogus values silently fall back to `time`. |
         *
         *     #### Item shape
         *
         *     ```json
         *     {
         *       "title": "string",
         *       "year": "integer | null  (extracted from the episode air time)",
         *       "date": "ISO-8601 string with -05:00 offset | null",
         *       "poster": "string  (relative path; prepend https://simkl.in/posters/ + size)",
         *       "rank": "integer | null  (Simkl popularity rank; null when not yet ranked)",
         *       "url": "string  (relative simkl.com URL)",
         *       "ids": {
         *         "simkl_id": "integer",
         *         "slug": "string"
         *       },
         *       "episode": {
         *         "season": "integer",
         *         "episode": "integer",
         *         "url": "string"
         *       }
         *     }
         *     ```
         *
         *     #### Nulls — what they mean
         *
         *     | Field | When null | Type |
         *     |---|---|---|
         *     | `date` | Catalog has no `Airs_Time` on file for this episode (rare — usually older or low-data titles) | [Type 4](/conventions/null-values#type-4) |
         *     | `rank` | Item not yet ranked, or rank value >= 999999 sentinel | [Type 4](/conventions/null-values#type-4) |
         *
         *     #### Error responses
         *
         *     | Status | When |
         *     |---|---|
         *     | `412 client_id_failed` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     No `400` — invalid `date`/`sort` values silently fall back to defaults. No `404` — empty result is `[]` with status `200`.
         */
        readonly get: operations["get-tv-airing-date"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/tv/best/{filter}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Top-rated TV shows
         * @description Top-rated TV shows. Mirrors the [Simkl Best TV](https://simkl.com/tv/best-shows/) pages. No `access_token` required.
         *
         *     Pick a bucket via the `{filter}` path segment:
         *
         *     | Filter | What you get |
         *     |---|---|
         *     | `all` | All-time top-rated. |
         *     | `year` | Top-rated for the current year. |
         *     | `month` | Top-rated for the current month. |
         *     | `voted` | Most-voted titles (sorted by total IMDB votes). Items also include a `votes` count. |
         *     | `watched` | Most-watched this month. Items also include a `watched` count. |
         *
         *     Unknown filter values fall back to `all`.
         *
         *     Optionally narrow by `type=series`, `documentary`, `entertainment`, or `animation`. Unknown values are ignored.
         *
         *     <Note>
         *     **60 items, no pagination.** The endpoint always returns up to 60 items in one call. The `page` and `limit` query parameters are accepted but ignored. For paginated browsing use [`GET /tv/genres/...`](/api-reference/simkl/get-tv-genres).
         *     </Note>
         *
         *     <Tip>
         *     **`type=documentary` can return `null`.** When the type filter doesn't match anything in the top set, the response body is bare `null` rather than an empty array. Handle both shapes in your parser.
         *     </Tip>
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     Unknown `filter` or `type` values silently fall back — no `400`. The endpoint never returns `404`.
         */
        readonly get: operations["get-best-tv"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/tv/episodes/{id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * List episodes for a TV show
         * @description Returns the full episode list for a Simkl TV show ID. Items include `season`, `episode`, `title`, `description`, `aired` (boolean), `img`, `date` (timezone-shifted), and `ids.simkl_id`. Specials appear with `type: "special"` after the regular episodes.
         *
         *     Responses are **Cloudflare-cached by Simkl ID**, so repeat lookups of popular shows are near-free. Parallel requests against this endpoint are explicitly allowed (see [Rate limits → Parallel requests](/resources/rate-limits#parallel-requests-when-allowed)).
         *
         *     **Cache invalidation is automatic.** When Simkl updates the underlying episode list (new episode airs, airdate change, title edit, image swap, etc.), the corresponding Cloudflare cache entry is purged server-side. The next call returns the fresh data — there's no TTL to wait out. Your own app-level cache, if any, still has to be invalidated by your client.
         *
         *     Use the parent show's Simkl ID. If you only have an external ID, resolve it via [`GET /redirect`](/api-reference/redirect) first.
         */
        readonly get: operations["get-tv-episodes-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/tv/genres/{genre}/{type}/{country}/{network}/{year}/{sort}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * TV by genre
         * @description <Warning>
         *     **Not for TV / console / 10-foot apps.** The V1 genre-browse endpoints return a thin per-item shape (`title`, `year`, `poster`, `ids`, `ratings`, `rank`). Building a TV-app grid that shows overview text, full ratings, networks, runtimes, recommendations, or trailers would force one per-item refetch against the detail endpoint per visible card. **Wait for the V2 Beta API**, which returns the richer per-item shape TV-app surfaces need in a single call. If you're targeting TV / console / streaming-box clients, please hold off integrating these endpoints.
         *     </Warning>
         *
         *     Browse TV shows filtered by genre, type, country, network, year, and sort order. Path is `/tv/genres/{genre}/{type}/{country}/{network}/{year}/{sort}` — all segments **required** (use `all` as the wildcard).
         *
         *     This is the **6-segment** variant (one more than movies + anime — TV has both `country` AND `network` filters).
         *
         *     | Path param | Values |
         *     |---|---|
         *     | `genre` | `all`, `action`, `adventure`, `animation`, `awards-show`, `children`, `comedy`, `crime`, `documentary`, `drama`, `erotica`, `family`, `fantasy`, `food`, `game-show`, `history`, `home-and-garden`, `horror`, `indie`, `korean-drama`, `martial-arts`, `mini-series`, `musical`, `mystery`, `news`, `podcast`, `reality`, `romance`, `science-fiction`, `soap`, `special-interest`, `sport`, `suspense`, `talk-show`, `thriller`, `travel`, `video-game-play`, `war`, `western` |
         *     | `type` | `all`, `series`, `mini-series`, `specials` |
         *     | `country` | `all` or ISO 3166-1 alpha-2 |
         *     | `network` | `all` or a network slug (`hbo`, `netflix`, `apple-tv`, `prime-video`, …) |
         *     | `year` | `all`, single year, or decade |
         *     | `sort` | `popular-this-week`, `popular-this-month`, `popular-all-time`, `rank`, `release-date`, `voted`, `watched` |
         *
         *     #### Pagination
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `page` | `1` | Hard-capped server-side at `20`. Higher values clamp silently. |
         *     | `limit` | `60` | Hard-capped server-side at `60`. Higher values clamp silently. Returned `X-Pagination-Limit` reflects the clamped value. |
         *
         *     `X-Pagination-*` headers on every response — see [Pagination](/conventions/pagination).
         *
         *     #### Silent fallbacks
         *
         *     Bad path segments DO NOT return errors:
         *
         *     | Bad input | What happens |
         *     |---|---|
         *     | Unknown `genre` slug (`zzz`) | Top-level response is `null` (NOT `[]`). |
         *     | Unknown `year` (e.g. `zzz`) | Silently treated as `all` — full result set. |
         *     | Unknown `sort` (`zzzsortzzz`) | Silently treated as default sort order. |
         *     | Unknown `country` / `network` | Silently treated as `all`. |
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412 client_id_failed` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     No `400` or `404` — bad segments fall back silently or return `null`.
         */
        readonly get: operations["get-tv-genres"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/tv/premieres/{param}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * TV premieres (new + upcoming)
         * @description TV premieres — recently aired or upcoming new shows. Mirrors the [Simkl TV Premieres](https://simkl.com/tv/premieres/) page. No `access_token` required.
         *
         *     Pass `new` for shows that already premiered (newest first), or `soon` for shows premiering in the next few weeks (soonest first). Any path value other than `new` is treated as `soon`.
         *
         *     The two shapes differ slightly: items in the `new` response include `rank` and `ratings`; items in the `soon` response don't carry those fields at all (the show hasn't aired enough to be ranked or rated yet).
         *
         *     <Note>
         *     **US and Canada only.** The list is restricted to shows produced in the US or Canada — there's no opt-out. If you want premieres from other regions, use [`GET /tv/genres/{genre}/{type}/{country}/{network}/{year}/{sort}`](/api-reference/simkl/get-tv-genres) with the country segment set to your target (`kr`, `jp`, `gb`, etc.).
         *     </Note>
         *
         *     #### Query parameters
         *
         *     | Param | Default | Notes |
         *     |---|---|---|
         *     | `type` | (any) | Optional. `series` or `documentary`. Anything else is ignored and you get the full list. |
         *     | `page` | `1` | 1 to 20. Higher values are reduced to 20. |
         *     | `limit` | `60` | 1 to 60. Higher values are reduced to 60. |
         *
         *     `X-Pagination-*` headers on every response — see [Pagination](/conventions/pagination).
         *
         *     The full per-item shape is in the **Response** panel on the right.
         *
         *     #### Errors
         *
         *     | Status | When |
         *     |---|---|
         *     | `412` | Missing or invalid `client_id` |
         *     | `500` | Server error |
         *
         *     Bogus `param` or `type` values silently fall back — no `400`. The endpoint never returns `404`.
         */
        readonly get: operations["get-tv-premieres"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/users/{user_id}/stats": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Get a user's watch statistics
         * @description <Warning>
         *     **The most expensive call in the Simkl API. Only fire it on an explicit user action.**
         *
         *     Stats are computed **live on every request** — there is no edge cache and no precomputed result cache. The server walks the user's entire watch history across all three catalogs (movies, TV, anime), looks up the runtime of every completed episode and movie, and aggregates everything from scratch. Response time scales with the size of the user's library.
         *
         *     **OK to call:** when the user opens a "My stats" / "Year in review" / profile screen, or taps a refresh button on a stats widget.
         *
         *     **Do not call:** on app launch, on resume from background, in any polling loop, speculatively to "warm" data, or for every user in a list (e.g. a friends leaderboard — batch via lazy loading). Apps that hammer this endpoint risk rate-limit throttling on the `client_id`.
         *     </Warning>
         *
         *     Returns aggregate stats for the given user — total movies / shows / anime watched, total time spent, episode counts, last-week activity, and basic profile info.
         *
         *     The `user_id` must be a **positive integer** — the numeric Simkl id of the target account. To fetch stats for the **authenticated user**, call [`POST /users/settings`](/api-reference/simkl/get-user-settings) once at app start and cache `account.id`, then pass that value here.
         *
         *     Public profiles can be fetched without a bearer token (clientId-only). Private profiles require either a bearer token belonging to the target user, or a connection the target user has granted the requester (otherwise `403 private_profile`).
         *
         *     This is `POST` for historical reasons — there is no request body.
         *
         *     #### Response shape
         *
         *     ```json
         *     {
         *      "user": {
         *      "id": 51,
         *      "name": "username",
         *      "joined_at": "2018-01-15T00:00:00Z",
         *      "avatar": "https://simkl.in/avatars/.../user_100.jpg",
         *      "gender": "Male",
         *      "loc": "Spain",
         *      "age": 28,
         *      "type": "vip"
         *      },
         *      "total_mins": 78230,
         *      "movies": {
         *      "total_mins": 18000,
         *      "plantowatch": { "mins": 0, "count": 12 },
         *      "completed": { "mins": 18000, "count": 200 },
         *      "dropped": { "mins": 0, "count": 1 }
         *      },
         *      "tv": {
         *      "total_mins": 35000,
         *      "watching": { "watched_episodes_count": 23, "count": 4, "left_to_watch_episodes": 12, "left_to_watch_mins": 600, "total_episodes_count": 35 }
         *      },
         *      "anime": {... },
         *      "watched_last_week": { "total_mins": 320, "movies_mins": 60, "tv_mins": 200, "anime_mins": 60 }
         *     }
         *     ```
         *
         *     The `user` block is omitted when the target user has not loaded any data (e.g. brand-new accounts); only `total_mins` and the per-domain blocks are guaranteed.
         *
         *     #### Errors
         *
         *     | Code | When |
         *     |---|---|
         *     | `404 user_id_failed` | `user_id` is `0` or any non-positive integer. There is **no shortcut** for the authenticated user — always pass a real numeric id. |
         *     | `403 private_profile` | The target user's profile is private and the requester does not have access. |
         */
        readonly post: operations["post-users-user-id-stats"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/users/recently-watched-background/{user_id}": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        /**
         * Redirect to a user's last-watched cover image
         * @description Pulls metadata about the user's most recently watched item — useful for "Now Watching" widgets, dashboard backgrounds, and embedded user-cards.
         *
         *     PUBLIC endpoint — no `access_token` required, just your `client_id`. The target user's profile must be public; private profiles return `404`.
         *
         *     #### Two response modes (selected by the `image` query param)
         *
         *     | `image` | Status | Body | Use case |
         *     |---|---|---|---|
         *     | _omitted_ | `200` | JSON with `id`, `url`, `title`, `poster`, `fanart` | Server-side render or custom card layout |
         *     | `poster` | `302` | Empty; `Location: https://simkl.net/posters/<key>_0.jpg` | Drop the request URL straight into `<img src=…>` |
         *     | `fanart` | `302` | Empty; `Location: https://simkl.net/fanart/<key>_0.jpg` | Same — full-bleed background image |
         *
         *     #### Drop-in `<img>` example
         *
         *     The `?image=` redirect modes are designed for `<img src="…">` tags. The browser follows the 302 automatically and renders the JPG — no JSON parsing, no string concatenation, no extra requests:
         *
         *     ```html
         *     <!-- Background image (1920×1080-ish) -->
         *     <img src="https://api.simkl.com/users/recently-watched-background/12345?image=fanart&client_id=YOUR_CLIENT_ID&app-name=my-app-name&app-version=1.0">
         *
         *     <!-- Cover poster (vertical) -->
         *     <img src="https://api.simkl.com/users/recently-watched-background/12345?image=poster&client_id=YOUR_CLIENT_ID&app-name=my-app-name&app-version=1.0">
         *     ```
         *
         *     #### JSON mode shape
         *
         *     The no-param mode returns the same image keys as the redirect modes — concatenate manually if you want to skip the second round-trip:
         *
         *     ```json
         *     {
         *       "id": 17465,
         *       "url": "https://simkl.com/tv/17465/game-of-thrones",
         *       "title": "Game of Thrones",
         *       "poster": "17/17465posterkey",
         *       "fanart": "17/17465fanartkey"
         *     }
         *     ```
         *
         *     Render as `https://simkl.net/posters/<poster>_0.jpg` / `https://simkl.net/fanart/<fanart>_0.jpg`.
         */
        readonly get: operations["get-users-recently-watched-background-user-id"];
        readonly put?: never;
        readonly post?: never;
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
    readonly "/users/settings": {
        readonly parameters: {
            readonly query?: never;
            readonly header?: never;
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly get?: never;
        readonly put?: never;
        /**
         * Get the authenticated user's settings
         * @description Returns the authenticated user's profile (name, avatar, bio, location, age) and account settings (timezone, plan type). `POST` for historical reasons — no body.
         *
         *     #### Response shape
         *
         *     ```json
         *     {
         *       "user": {
         *         "name": "username",
         *         "joined_at": "2018-01-15T00:00:00Z",
         *         "gender": "Male",
         *         "avatar": "https://simkl.in/avatars/.../user_100.jpg",
         *         "bio": "I like anime.",
         *         "loc": "Spain",
         *         "age": 28
         *       },
         *       "account": {
         *         "id": 12345,
         *         "timezone": "Europe/Madrid",
         *         "type": "vip"
         *       }
         *     }
         *     ```
         *
         *     `account.type` is one of `free`, `pro`, `vip`. Fields like `gender` are blank if the user disabled them in their privacy settings.
         *
         *     #### When to refetch
         *
         *     User settings are **set-and-forget** in practice — most users configure their timezone / date format / privacy preferences once and never touch them again. **Don't refetch on a timer or on every app launch / wake from background.** Instead, gate the refetch on [`/sync/activities`](/api-reference/simkl/get-activities), which returns a `settings.all` timestamp that bumps when the user changes any account-level preference. Refetch only when that timestamp moves since the value you saved last time. Most launches will do **zero** extra calls. Full pattern + code example at [Dates and timezones → User timezone preference](/conventions/dates#user-timezone-preference).
         */
        readonly post: operations["post-users-settings"];
        readonly delete?: never;
        readonly options?: never;
        readonly head?: never;
        readonly patch?: never;
        readonly trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * @description Simkl account plan tier. `free` is the default; `pro` and `vip` are paid tiers that unlock higher rate limits and additional features. Some endpoints gate behavior on this value.
         * @enum {string}
         */
        readonly AccountPlan: "free" | "pro" | "vip";
        /** @description Last-activity envelope returned by `GET /sync/activities`. Use `all` as the cheapest first-pass check, then drill into a per-domain block only when its `all` has moved. */
        readonly Activities: {
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Newest timestamp across every domain and bucket. Best first-level check — if this hasn't moved since your last sync, nothing has changed.
             */
            readonly all: string | null;
            readonly anime: components["schemas"]["ActivityShowBlock"];
            readonly movies: components["schemas"]["ActivityMovieBlock"];
            readonly settings: components["schemas"]["ActivitySettingsBlock"];
            readonly tv_shows: components["schemas"]["ActivityShowBlock"];
        };
        /** @description Per-domain timestamps for movies. Movies are single-session content, so this block **does not include `watching` or `hold`** — those keys are omitted entirely (not null). See [Watchlist statuses](/conventions/list-statuses) for the per-type matrix. */
        readonly ActivityMovieBlock: {
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Latest update across movies.
             */
            readonly all: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when movies move into or out of `completed`.
             */
            readonly completed: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when movies move into or out of `dropped`.
             */
            readonly dropped: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when movies move into or out of `plantowatch`.
             */
            readonly plantowatch: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped on any movie scrobble/playback activity.
             */
            readonly playback: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped on any movie rating add/change/remove.
             */
            readonly rated_at: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when movies are removed from the user's library entirely. `date_from` won't surface removals — call [`GET /sync/all-items/movies/{status}`](/api-reference/simkl/get-all-items) with `extended=simkl_ids_only` (cheapest payload — just the IDs) and diff against your local cache. Walkthrough: [Detecting deletions](/guides/sync#phase-2-continuous-sync).
             */
            readonly removed_from_list: string | null;
        };
        /** @description Top-level settings change marker. Bumped when the user changes any setting at https://simkl.com/settings/ (display name, time zone, privacy, etc.). */
        readonly ActivitySettingsBlock: {
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Most recent change to account settings, or `null` if the user has never changed any setting since signup.
             */
            readonly all: string | null;
        };
        /** @description Per-domain timestamps for TV shows and anime. Both types share the full five-status set (watching, plantowatch, hold, dropped, completed). Each timestamp is an ISO-8601 datetime, or `null` if the user has never had activity in that bucket — a *Type 1* null ("never happened yet", see [Null-value conventions](/conventions/null-values)). */
        readonly ActivityShowBlock: {
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Latest update across this domain. Fast first-pass check before drilling into per-status fields.
             */
            readonly all: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when items move into or out of the `completed` bucket.
             */
            readonly completed: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when items move into or out of the `dropped` bucket.
             */
            readonly dropped: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when items move into or out of the `hold` bucket.
             */
            readonly hold: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when items move into or out of the `plantowatch` bucket.
             */
            readonly plantowatch: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped on any scrobble/playback activity. After a bump, call `GET /sync/playback/{type}` to refresh in-progress sessions.
             */
            readonly playback: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped on any rating add/change/remove for this domain. After a bump, call `GET /sync/ratings/{type}/{rating}` with `date_from` to fetch only the changed ratings.
             */
            readonly rated_at: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when items are removed from the user's library entirely. `date_from` won't surface removals — to reconcile, call [`GET /sync/all-items/{type}/{status}`](/api-reference/simkl/get-all-items) with `extended=simkl_ids_only` (cheapest payload — just the IDs) and diff against your local cache. Walkthrough: [Detecting deletions](/guides/sync#phase-2-continuous-sync).
             */
            readonly removed_from_list: string | null;
            /**
             * Format: date-time
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Bumped when items move into or out of the `watching` bucket, or when episodes are marked/unmarked watched.
             */
            readonly watching: string | null;
        };
        /** @description Body for `POST /sync/add-to-list`. Moves items into one of the user's Watchlist statuses. Items go under `movies[]`, `shows[]`, or `anime[]` — Simkl resolves anime titles correctly under either `shows[]` or `anime[]`, so match the field to your data type when known. */
        readonly AddToListRequest: {
            /** @description Array of anime entries (same shape as `shows[]`). */
            readonly anime?: readonly components["schemas"]["Show"][];
            readonly movies?: readonly components["schemas"]["Movie"][];
            readonly shows?: readonly components["schemas"]["Show"][];
            readonly to: components["schemas"]["WatchlistStatus"];
        };
        /** @description Response from `POST /sync/add-to-list`. */
        readonly AddToListResponse: {
            readonly added?: {
                readonly anime?: readonly {
                    /** @description Echoed IDs from the request. */
                    readonly ids?: {
                        readonly [key: string]: unknown;
                    };
                    /** @example The Walking Dead */
                    readonly title?: string;
                    readonly to?: components["schemas"]["WatchlistStatus"];
                    /** @example 2010 */
                    readonly year?: number;
                }[];
                readonly movies?: readonly {
                    /** @description Echoed IDs from the request. */
                    readonly ids?: {
                        readonly [key: string]: unknown;
                    };
                    /** @example The Walking Dead */
                    readonly title?: string;
                    readonly to?: components["schemas"]["WatchlistStatus"];
                    /** @example 2010 */
                    readonly year?: number;
                }[];
                readonly shows?: readonly {
                    /** @description Echoed IDs from the request. */
                    readonly ids?: {
                        readonly [key: string]: unknown;
                    };
                    /** @example The Walking Dead */
                    readonly title?: string;
                    readonly to?: components["schemas"]["WatchlistStatus"];
                    /** @example 2010 */
                    readonly year?: number;
                }[];
            };
            readonly not_found?: components["schemas"]["NotFoundReport"];
        };
        /**
         * @description One item in the user's library. The exact set of fields present depends on the `extended` query parameter:
         *
         *     - **no `extended`** (default): metadata fields + `<show|movie>` block with `ids` + watch state
         *     - **`extended=simkl_ids_only`**: ONLY `<show|movie>.ids: {simkl, slug}` — smallest payload, ideal for `date_from` deltas
         *     - **`extended=ids_only`**: ONLY `<show|movie>.ids` including all external IDs (imdb, tmdb, tvdb, mal, anidb, anilist, kitsu)
         *     - **`extended=full`**: adds `<show|movie>.runtime` and (for shows/anime with episodes loaded) `seasons[].episodes[]`
         *     - **`extended=full_anime_seasons`**: same as `full` plus `mapped_tvdb_seasons` on anime entries
         */
        readonly AllItemsEntry: {
            /**
             * Format: date-time
             * @description ISO-8601 timestamp when the user added this item to their watchlist. **Type 4 null** — `null` for legacy entries without a recorded add-time. See [Null and missing values](/conventions/null-values).
             * @example 2026-05-15T00:35:15Z
             */
            readonly added_to_watchlist_at?: string | null;
            /**
             * @description Type 4 null — anime_type unknown for this title. Present only on `anime[]` entries. The MyAnimeList-style classification of the anime title. See [Null and missing values](/conventions/null-values).
             * @enum {string|null}
             */
            readonly anime_type?: "tv" | "movie" | "ova" | "ona" | "special" | "music video" | null;
            /** @description Present only with `allow_rewatch=yes`. `true` on synthesized rewatch-session entries; `false` on the canonical entry. See the [Rewatches guide](/guides/rewatches). Simkl Pro / VIP feature. */
            readonly is_rewatch?: boolean;
            /**
             * @description Most recently watched episode marker (e.g. `"S05E16"`). **Type 4 null** — `null` on movies (no episodes) and on shows/anime where no episode has been watched yet.
             * @example S05E16
             */
            readonly last_watched?: string | null;
            /**
             * Format: date-time
             * @description ISO-8601 timestamp of the most recent watch event. **Type 4 null** — `null` if the user has never watched any episode (e.g. `plantowatch` items). See [Null and missing values](/conventions/null-values).
             * @example 2026-05-15T00:35:15Z
             */
            readonly last_watched_at?: string | null;
            /** @description Present only on `anime[]` entries with `extended=full_anime_seasons`. TVDB season numbers this anime maps to. */
            readonly mapped_tvdb_seasons?: readonly number[];
            /** @description Present only with `memos=yes`. The user's per-item memo, or an empty object `{}` when no memo is set. See [`POST /sync/history`](/api-reference/simkl/add-to-history) for setting memos. */
            readonly memo?: {
                /**
                 * @description `false` for the public branch — anyone visiting the owner's profile can read this memo.
                 * @example false
                 * @enum {boolean}
                 */
                readonly is_private: false;
                /**
                 * @description The memo body. Markdown is not parsed — Simkl stores and returns it as plain text.
                 * @example Best season of the show — rewatching with friends next month.
                 */
                readonly text: string;
            } | {
                /**
                 * @description `true` for the private branch — only the owner sees this memo.
                 * @example true
                 * @enum {boolean}
                 */
                readonly is_private: true;
                /**
                 * @description The memo body. Plain text. Hidden from other users.
                 * @example Remember to email Mom about ep 7 before she watches it.
                 */
                readonly text: string;
            } | Record<string, never>;
            /** @description Present for `movies` entries (mutually exclusive with `show`). */
            readonly movie?: {
                /** @description Always includes `simkl` + `slug`. With `extended=ids_only` or higher, includes all external IDs. */
                readonly ids?: {
                    readonly [key: string]: unknown;
                };
                /** @description Type 4 null — no poster on file for this title. See [Null and missing values](/conventions/null-values). */
                readonly poster?: string | null;
                /** @description Type 4 null — runtime not on file. Present only with `extended=full`. See [Null and missing values](/conventions/null-values). */
                readonly runtime?: number | null;
                /** @example The Godfather */
                readonly title?: string;
                /** @description Type 4 null — release year not on file. See [Null and missing values](/conventions/null-values). */
                readonly year?: number | null;
            };
            /**
             * @description Next episode marker (e.g. `"S08E03"`). **Type 4 null** — `null` when caught up, when status is `completed`/`dropped`, or on movies.
             * @example S08E03
             */
            readonly next_to_watch?: string | null;
            /** @description Present only with `next_watch_info=yes` AND `status: watching` AND there is a next episode to watch. */
            readonly next_to_watch_info?: {
                /**
                 * Format: date-time
                 * @description Type 4 null — release date not on file for the next episode. Format is ISO-8601 with timezone offset. See [Null and missing values](/conventions/null-values).
                 */
                readonly date?: string | null;
                readonly episode?: number;
                /** @description Omitted for anime entries. */
                readonly season?: number;
                /** @example How the West Was 1010001 */
                readonly title?: string;
            };
            /** @description Episodes that haven't aired yet. `0` on movies and completed series. */
            readonly not_aired_episodes_count?: number;
            /** @description Present only on rewatch entries (`is_rewatch: true`). */
            readonly rewatch_id?: number;
            /**
             * @description Present only on rewatch entries.
             * @enum {string}
             */
            readonly rewatch_status?: "active" | "completed" | "closed";
            /** @description Per-season breakdown. Present only with `extended=full` (or `extended=full_anime_seasons`) AND the item is `watching` (or `include_all_episodes=yes` for `completed`/`dropped`). */
            readonly seasons?: readonly {
                readonly episodes?: readonly {
                    /** @description Present only with `episode_tvdb_id=yes`. */
                    readonly ids?: {
                        readonly tvdb_id?: number;
                    };
                    readonly number?: number;
                    /** @description Present only with `extended=full_anime_seasons` on anime entries. */
                    readonly tvdb?: {
                        readonly episode?: number;
                        readonly season?: number;
                    };
                    /**
                     * Format: date-time
                     * @description Per-episode watch timestamp. Present only with `episode_watched_at=yes`.
                     */
                    readonly watched_at?: string;
                }[];
                readonly number?: number;
            }[];
            /** @description Present for `shows` and `anime` entries (mutually exclusive with `movie`). */
            readonly show?: {
                /** @description Always includes `simkl` + `slug`. With `extended=ids_only` or higher, includes all external IDs Simkl has on file (imdb, tmdb, tvdb, mal, anidb, anilist, kitsu, etc.). */
                readonly ids?: {
                    readonly [key: string]: unknown;
                };
                /**
                 * @description Type 4 null — no poster on file for this title. See [Null and missing values](/conventions/null-values).
                 * @example 16/16913426086fc13
                 */
                readonly poster?: string | null;
                /**
                 * @description Type 4 null — episode runtime not on file. Present only with `extended=full` or `extended=full_anime_seasons`. See [Null and missing values](/conventions/null-values).
                 * @example 43
                 */
                readonly runtime?: number | null;
                /** @example The Walking Dead */
                readonly title?: string;
                /**
                 * @description Type 4 null — release year not on file. See [Null and missing values](/conventions/null-values).
                 * @example 2010
                 */
                readonly year?: number | null;
            };
            /**
             * @description Current watchlist status. Movies skip `watching` and `hold` per [Watchlist statuses](/conventions/list-statuses).
             * @enum {string}
             */
            readonly status?: "watching" | "plantowatch" | "hold" | "completed" | "dropped";
            /** @description Total episodes in the series (including unaired). `0` on movies. */
            readonly total_episodes_count?: number;
            /**
             * Format: date-time
             * @description ISO-8601 timestamp when the user set their rating. **Type 4 null** — `null` if not rated. See [Null and missing values](/conventions/null-values).
             */
            readonly user_rated_at?: string | null;
            /** @description The user's rating (1-10). **Type 4 null** — `null` if not rated. See [Null and missing values](/conventions/null-values). */
            readonly user_rating?: number | null;
            /** @description Number of episodes the user has watched. `0` for `plantowatch` items and movies. */
            readonly watched_episodes_count?: number;
        } & {
            readonly [key: string]: unknown;
        };
        /** @description Top-level dict keyed by `shows`, `movies`, and `anime`. Each key is an array of `AllItemsEntry` objects. **Keys are present only when there's at least one item in that bucket** — an empty library returns `{}`; a library with only movies returns `{ movies: [...] }` with no `shows` or `anime` keys. */
        readonly AllItemsResponse: {
            readonly anime?: readonly components["schemas"]["AllItemsEntry"][];
            readonly movies?: readonly components["schemas"]["AllItemsEntry"][];
            readonly shows?: readonly components["schemas"]["AllItemsEntry"][];
        };
        /**
         * @description Classification of an entry in `alt_titles`. `official` = broadcaster/distributor-supplied localization, `short` = shortened form, `synonym` = community-supplied alias, `original` = original-language title (typically Japanese for anime).
         * @enum {string}
         */
        readonly AltTitleType: "official" | "short" | "synonym" | "original";
        /** @description Standard anime object. Like Show, but may include `anime_type`. Episode numbering follows AniDB. */
        readonly Anime: {
            readonly anime_type?: components["schemas"]["AnimeFormat"];
            readonly episodes?: readonly components["schemas"]["Episode"][];
            readonly ids: components["schemas"]["Ids"];
            /** @example Attack on Titan */
            readonly title?: string;
            /** @example 2013 */
            readonly year?: number;
        };
        /** @description Full anime record returned by `GET /anime/{id}`. Shares most fields with `ShowDetail` and adds anime-specific keys: `anime_type`, `en_title`, `studios`, `relations`, `season_name_year`, `mapped_tvdb_seasons`, plus extra `ids` (`mal`, `anidb`, `anilist`, `kitsu`). Cloudflare-cached by Simkl ID. The `extended` query param is a legacy no-op here. The anime detail handler is `include`d from the TV detail handler ( → `include ''`), so the response shape is identical to `ShowDetail` plus the anime-specific fields below. */
        readonly AnimeDetail: {
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly airs?: {
                readonly [key: string]: unknown;
            } | null;
            readonly alt_titles?: readonly {
                readonly lang?: number;
                readonly name?: string;
                readonly type?: components["schemas"]["AltTitleType"];
            }[];
            readonly anime_type: components["schemas"]["AnimeFormat"];
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly certification?: string | null;
            /** @description Almost always `JP` for anime. Type 4 null on rare productions. */
            readonly country?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly droprate?: string | null;
            /** @description Localized English title when available. Type 4 null when no English title is on file (e.g. older classics like Death Note return an empty string here). */
            readonly en_title?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly fanart?: string | null;
            /**
             * Format: date
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values).
             */
            readonly first_aired?: string | null;
            readonly genres?: readonly string[];
            readonly ids: components["schemas"]["Ids"];
            /**
             * Format: date
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values).
             */
            readonly last_aired?: string | null;
            /** @description AniDB/Simkl season numbers mapped onto the corresponding TVDB season numbers (anime catalogues split seasons differently between databases). */
            readonly mapped_tvdb_seasons?: readonly number[];
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Originating TV station / streamer. */
            readonly network?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly overview?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly poster?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly rank?: number | null;
            /** @description Ratings keyed by source. Anime always carry `simkl` and `mal`; classic anime also include `imdb` when an IMDb entry exists. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly mal?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            } & {
                readonly [key: string]: components["schemas"]["ExternalRating"];
            };
            /** @description Related-titles graph: prequels, sequels, side stories, alternate versions. Each entry carries a small media-object plus a `relation_type` and `is_direct` flag indicating the relation. */
            readonly relations?: readonly ({
                readonly anime_type?: components["schemas"]["AnimeFormat"];
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly en_title?: string | null;
                readonly ids?: components["schemas"]["Ids"];
                readonly is_direct?: boolean;
                readonly relation_type?: string;
                readonly title?: string;
                readonly year?: number;
            } & {
                readonly [key: string]: unknown;
            })[];
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Episode runtime in minutes. */
            readonly runtime?: number | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Display string like `Spring 2019` indicating the broadcasting cour. */
            readonly season_name_year?: string | null;
            /**
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Production lifecycle bucket. **Closed set** of three values; the value is computed from the catalog's `Status` column plus the next-release timestamp at request time:
             *
             *     - `tba` — air date is in the future (next-release timestamp > now)
             *     - `ended` — catalog status is `Ended`
             *     - `airing` — everything else (currently releasing, ongoing, hiatus)
             *
             *     Note this is the **detail-endpoint** status. Listing endpoints (/anime/airing, /anime/best, etc.) use a wider enum from `::` (`returning series`, `ongoing`, `released`, `canceled`, `planned`, `in production`, `post production`, `rumored`, `upcoming`) — different shape, document separately.
             * @enum {string|null}
             */
            readonly status?: "tba" | "ended" | "airing" | null;
            /** @description Production studios. Each entry typically carries a `name` and other identifiers. */
            readonly studios?: readonly {
                readonly [key: string]: unknown;
            }[];
            /** @description Original-language title (often romanized Japanese for anime). */
            readonly title: string;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly total_episodes?: number | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly trailers?: readonly {
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly name?: string | null;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly size?: number | null;
                readonly youtube?: string;
            }[] | null;
            /**
             * @description Always `anime` on this endpoint.
             * @enum {string}
             */
            readonly type: "anime";
            readonly users_recommendations?: readonly {
                readonly ids?: {
                    readonly simkl?: number;
                    readonly slug?: string;
                };
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly poster?: string | null;
                readonly title?: string;
                readonly type?: string;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly year?: number | null;
            }[];
            readonly year: number;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly year_start_end?: string | null;
        } & {
            readonly [key: string]: unknown;
        };
        /**
         * @description Anime episode listing entry returned by `GET /anime/episodes/{id}`. Same shape as `EpisodeDetail` except:
         *
         *     - `season` is **omitted entirely** (Type 2 null) for regular TV-style anime episodes — AniDB numbers anime sequentially, not by season. Specials and movies that show up in the listing may carry `season`.
         *     - Adds an optional `tvdb` object with the corresponding TVDB season/episode mapping when available. AniDB and TVDB number anime differently, so this is the bridge for anime apps that index against TVDB.
         */
        readonly AnimeEpisodeDetail: {
            readonly aired?: boolean;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly date?: string | null;
            readonly description?: string | null;
            /** @description AniDB-style sequential episode number. */
            readonly episode: number;
            readonly ids: {
                readonly simkl_id: number;
            };
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly img?: string | null;
            /** @description Only present for specials and movies; omitted for regular TV-numbered episodes. */
            readonly season?: number;
            readonly title: string;
            /** @description TVDB season/episode mapping for cross-referencing against TVDB-indexed catalogues. Omitted when no TVDB mapping is on file. */
            readonly tvdb?: {
                readonly episode?: number;
                readonly season?: number;
            };
            readonly type: components["schemas"]["EpisodeType"];
        };
        /**
         * @description Anime production format. `tv` is the common case; movies, OVAs, ONAs, and music videos all surface through the `/anime/*` endpoints with the same response shape.
         * @enum {string}
         */
        readonly AnimeFormat: "tv" | "movie" | "special" | "ova" | "ona" | "music video";
        /** @description External IDs for an anime. Any one is enough; `mal` / `anidb` / `anilist` / `kitsu` are most useful for anime-only sources, while `simkl`, `imdb`, `tmdb`, and `tvdb` work for the cross-domain mapping. */
        readonly AnimeIds: {
            /** @description AnimeNewsNetwork-style anfo ID. */
            readonly anfo?: string;
            /**
             * @description AniDB ID. Specifying just this is enough for anime lookups.
             * @example 9541
             */
            readonly anidb?: string;
            /**
             * @description AniList ID.
             * @example 16498
             */
            readonly anilist?: string;
            /** @description Anime-Planet slug. */
            readonly animeplanet?: string;
            /** @description aniSearch ID. */
            readonly anisearch?: string;
            /** @description AnimeNewsNetwork ID. */
            readonly ann?: string;
            /**
             * @description IMDb ID.
             * @example tt2560140
             */
            readonly imdb?: string;
            /**
             * @description Kitsu ID.
             * @example 7442
             */
            readonly kitsu?: string;
            /** @description LiveChart ID. */
            readonly livechart?: string;
            /**
             * @description MyAnimeList ID.
             * @example 16498
             */
            readonly mal?: string;
            /**
             * @description Simkl anime ID.
             * @example 39687
             */
            readonly simkl?: number;
            /**
             * @description Simkl URL slug.
             * @example shingeki-no-kyojin
             */
            readonly slug?: string;
            /**
             * @description TMDb show or movie ID (depending on anime_type).
             * @example 1429
             */
            readonly tmdb?: string;
            /**
             * @description TVDB show ID (integer) or slug (string).
             * @example 267440
             */
            readonly tvdb?: string;
        } & {
            readonly [key: string]: unknown;
        };
        /**
         * Best-of item
         * @description One entry from `/tv/best/{filter}` or `/anime/best/{filter}`. All filters share the base shape. The `votes` field is only there when `filter=voted`; the `watched` field is only there when `filter=watched`.
         */
        readonly BestItem: {
            /** @description `simkl_id` and `slug` are always present. */
            readonly ids: {
                readonly simkl_id: number;
                readonly slug: string;
            };
            /** @description Type 4 null — no poster on file. See [Null and missing values](/conventions/null-values#type-4). When present, it's an image path fragment — build the full URL using the patterns in [Image conventions](/conventions/images) (e.g. `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`). */
            readonly poster?: string | null;
            /** @description Aggregate ratings. Always carries `simkl`. TV items carry `imdb`; anime items carry `mal` (the other key isn't present at all). */
            readonly ratings: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly mal?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            };
            /** @description Display title. */
            readonly title: string;
            /**
             * @description simkl.com URL relative to the root, with the slug appended.
             * @example /tv/11121/breaking-bad
             */
            readonly url: string;
            /** @description Total IMDB / MAL vote count (whichever applies). Only present when you call with `filter=voted` — absent from items on other filters. */
            readonly votes?: number;
            /** @description Number of Simkl users who watched this title this month. Only present when you call with `filter=watched` — absent from items on other filters. */
            readonly watched?: number;
            /** @description Premiere year. */
            readonly year: number;
        };
        /** Best-of response */
        readonly BestResponse: readonly components["schemas"]["BestItem"][] | null;
        /**
         * Calendar entry
         * @description A single calendar entry. The same shape appears in both the rolling-window file (`/calendar/{type}.json`) and the monthly archive (`/calendar/{year}/{month}/{type}.json`). Per-type variations: TV / anime items carry an `episode` block; movie files do not. Anime items additionally carry `anime_type`.
         */
        readonly CalendarItem: {
            /**
             * @description **Anime files only.** Catalog format for the title. Movies and TV files omit this key entirely.
             * @enum {string}
             */
            readonly anime_type?: "tv" | "movie" | "ova" | "ona" | "special" | "music";
            /**
             * @description Air/release timestamp with the catalog's timezone offset (e.g. `2026-05-16T00:00:00-05:00` for US TV, `+09:00` for Japanese anime). Use this for chronological sorting and timezone-aware display.
             * @example 2026-05-16T00:00:00-05:00
             */
            readonly date: string;
            /** @description **TV / anime only.** Episode reference for the airing. Movies omit this block entirely. */
            readonly episode?: {
                /** @description Episode number within the season (1-based). */
                readonly episode: number;
                /** @description Season number. **Present on TV; omitted on anime** (anime uses AniDB sequential numbering — no seasons). Type 2 null (key absence) on anime. */
                readonly season?: number;
                /**
                 * Format: uri
                 * @description Absolute simkl.com URL for the episode.
                 */
                readonly url: string;
            };
            /** @description External and Simkl IDs for the item. Always carries `simkl_id` and `slug`. `tmdb` is near-universal. `imdb` appears on TV / movies; `mal` on anime. Additional slug variants (`letterslug`, `traktmslug`, `tvdbslug`, `trakttvslug`, `mdlslug`, etc.) may appear on items that have those platform links — the response is permissive. */
            readonly ids: {
                /** @description AniDB ID. */
                readonly anidb?: string;
                /** @description AniList ID. */
                readonly anilist?: string;
                /** @description IMDb ID (`tt…`). */
                readonly imdb?: string;
                /** @description Kitsu ID. */
                readonly kitsu?: string;
                /** @description MyAnimeList ID. */
                readonly mal?: string;
                /** @description Canonical Simkl ID. */
                readonly simkl_id: number;
                /** @description Simkl URL slug. */
                readonly slug: string;
                /** @description TMDB ID. */
                readonly tmdb?: string;
                /** @description TVDB ID. */
                readonly tvdb?: string;
            } & {
                readonly [key: string]: unknown;
            };
            /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. **Type 4 null** — `null` when no poster is on file. See [Null and missing values](/conventions/null-values#type-4). */
            readonly poster?: string | null;
            /** @description Simkl popularity rank. `0` for items that aren't yet ranked (very common on new / regional titles). Lower non-zero values = more popular. */
            readonly rank: number;
            /** @description Aggregate ratings keyed by source (`simkl`, `imdb`, `mal`). Only sources with on-file data appear. */
            readonly ratings?: {
                readonly [key: string]: components["schemas"]["ExternalRating"];
            };
            /**
             * Format: date
             * @description Original premiere date in `YYYY-MM-DD` format. The show or movie's first-ever release (not the per-episode air date — that's in `date`).
             * @example 2016-10-15
             */
            readonly release_date: string;
            /** @description Display title. */
            readonly title: string;
            /**
             * Format: uri
             * @description Absolute simkl.com URL (with slug).
             * @example https://simkl.com/tv/1520136/ruin-road
             */
            readonly url: string;
        };
        /**
         * Changes response
         * @description Catalog IDs that changed in the requested window, grouped by type. Each key is OPTIONAL — keys whose bucket is empty are omitted entirely. An all-empty response is `{}`.
         */
        readonly ChangesResponse: {
            /** @description Simkl IDs of anime whose metadata changed in the window. */
            readonly anime?: readonly number[];
            /** @description Simkl IDs of movies whose metadata changed in the window. */
            readonly movies?: readonly number[];
            /** @description Simkl IDs of TV shows whose metadata changed in the window. */
            readonly shows?: readonly number[];
        };
        /** @description Episode reference. Use `season` + `number`, or `ids`. */
        readonly Episode: {
            readonly ids?: components["schemas"]["Ids"];
            /** @example 2 */
            readonly number?: number;
            /** @example 1 */
            readonly season?: number;
            /**
             * Format: date-time
             * @description ISO-8601 GMT timestamp.
             * @example 2014-09-01T09:10:11Z
             */
            readonly watched_at?: string;
        };
        /** @description Episode listing entry returned by `GET /tv/episodes/{id}`. Cloudflare-cached by parent show ID. Nullable fields here follow [Null and missing values · Type 4 (unknown / data not on file)](/conventions/null-values). */
        readonly EpisodeDetail: {
            /** @description `true` if the episode has aired, `false` if it's still upcoming. */
            readonly aired?: boolean;
            /** @description Air date+time in the originating network's timezone (e.g. `2011-04-17T21:00:00-05:00`). Type 4 null when the schedule isn't on file. */
            readonly date?: string | null;
            /** @description Synopsis. Type 4 null when no synopsis is on file. */
            readonly description?: string | null;
            /** @description Episode number within the season (1-based). */
            readonly episode?: number;
            readonly ids: {
                /** @description Simkl's internal numeric ID for this episode. Distinct from `ids.simkl` on the parent show. */
                readonly simkl_id: number;
            };
            /** @description Episode still image path. Compose via [Images](/conventions/images). Type 4 null when no still is on file. */
            readonly img?: string | null;
            /** @description Season number (1-based). */
            readonly season?: number;
            /** @description Episode title in the response language. */
            readonly title: string;
            readonly type: components["schemas"]["EpisodeType"];
        };
        /** @description External IDs for an episode. Only `tvdb` and `anidb` are accepted as scrobble episode-ID lookups. Pass either; if both are sent, `tvdb` is tried first. */
        readonly EpisodeIds: {
            /**
             * @description AniDB episode ID.
             * @example 142278
             */
            readonly anidb?: string;
            /**
             * @description TVDB episode ID.
             * @example 4274616
             */
            readonly tvdb?: string;
        };
        /**
         * @description Episode classification. `episode` for regular numbered episodes, `special` for one-off content (specials, clip shows, behind-the-scenes, picture dramas, etc.). On TV episode lists specials follow the regular run; on anime listings specials and movies share this enum.
         * @enum {string}
         */
        readonly EpisodeType: "episode" | "special";
        /** @description Standard error envelope for 4xx and 5xx responses. Branch on `error` (machine-readable identifier) — `message`, when present, is human-readable guidance and is **not stable across releases**. */
        readonly ErrorEnvelope: {
            /**
             * @description HTTP status code echoed in the body for convenience — same value as the response status line. Always an integer.
             * @example 401
             */
            readonly code: number;
            /**
             * @description Machine-readable error identifier. Stable across responses — use this for programmatic branching in client code. Examples: `user_token_failed`, `client_id_failed`, `empty_field`, `wrong_parameter`, `id_err`, `rate_limit`.
             * @example user_token_failed
             */
            readonly error: string;
            /**
             * @description Human-readable error guidance. Optional — present on most errors, but not guaranteed. May reference the specific field or value that triggered the error. NOT stable; do not parse.
             * @example Your client_id is wrong. Try another one
             */
            readonly message?: string;
        };
        /** @description Standard error envelope for 4xx and 5xx responses. Branch on `error` (machine-readable identifier) — `message`, when present, is human-readable guidance and is **not stable across releases**. */
        readonly ErrorResponse: {
            /**
             * @description HTTP status code echoed in the body for convenience — same value as the response status line. Always an integer.
             * @example 401
             */
            readonly code: number;
            /**
             * @description Machine-readable error identifier. Stable across responses — use this for programmatic branching in client code. Examples: `user_token_failed`, `client_id_failed`, `empty_field`, `wrong_parameter`, `id_err`, `rate_limit`.
             * @example user_token_failed
             */
            readonly error: string;
            /**
             * @description Human-readable error guidance. Optional — present on most errors, but not guaranteed. May reference the specific field or value that triggered the error. NOT stable; do not parse.
             * @example Your client_id is wrong. Try another one
             */
            readonly message?: string;
        };
        /** @description External-source rating. */
        readonly ExternalRating: {
            /** @description Rating value (0–10). */
            readonly rating?: number;
            /** @description Number of votes contributing to the rating. */
            readonly votes?: number;
        };
        /**
         * Discover entry
         * @description A single entry from any of the genre-filter endpoints (/movies/genres/*, /tv/genres/*, /anime/genres/*). All three share this shape via the same server-side handler. Per-type variations: anime items carry `anime_type`; movie items carry `ids.tmdb`.
         */
        readonly GenresItem: {
            /**
             * @description **Anime items only.** Catalog format.
             * @enum {string}
             */
            readonly anime_type?: "tv" | "movie" | "ova" | "ona" | "special" | "music";
            /** @description Release / first-air timestamp with the catalog's timezone offset (e.g. `2014-11-05T00:00:00-05:00` for US releases, `+09:00` for anime). **Type 4 null** when no release date is on file. See [Null and missing values](/conventions/null-values#type-4). */
            readonly date?: string | null;
            /** @description Image path fragment for fanart. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/fanart/{fanart}_medium.webp&q=90`. **Type 4 null** when no fanart on file. See [Null and missing values](/conventions/null-values#type-4). */
            readonly fanart?: string | null;
            /** @description Identifier block. `simkl_id` + `slug` are always present. `tmdb` appears on movie items (the discover query requires a TMDB-linked record — items without one are filtered out). */
            readonly ids: {
                readonly simkl_id: number;
                readonly slug: string;
                /** @description Movie items only. */
                readonly tmdb?: string;
            } & {
                readonly [key: string]: unknown;
            };
            /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. **Type 4 null** when no poster on file. See [Null and missing values](/conventions/null-values#type-4). */
            readonly poster?: string | null;
            /** @description Simkl popularity rank. **Type 4 null** when the item is not yet ranked or the catalog sentinel value (>= 999999) is present. See [Null and missing values](/conventions/null-values#type-4). */
            readonly rank?: number | null;
            /** @description Aggregate ratings. Always carries `simkl`. TV / movies additionally carry `imdb`; anime carries `mal` instead. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly mal?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            };
            /** @description Display title. */
            readonly title: string;
            /**
             * @description Relative simkl.com path with slug. Prepend `https://simkl.com` to deep-link. Each catalog uses its own prefix: `/movies/{simkl_id}/{slug}` for movies, `/tv/{simkl_id}/{slug}` for TV, `/anime/{simkl_id}/{slug}` for anime.
             * @example /movies/430306/avengers-endgame
             */
            readonly url: string;
            /** @description Premiere year (from the release date). **Type 4 null** when the catalog has no release date on file. See [Null and missing values](/conventions/null-values#type-4). */
            readonly year?: number | null;
        };
        /** Discover response */
        readonly GenresResponse: readonly components["schemas"]["GenresItem"][] | null;
        /** @description Response from `POST /sync/history`. Note: `not_found.shows` includes any anime entries that failed to resolve, regardless of whether they were sent under `anime[]` or `shows[]` — there is no separate `not_found.anime` bucket. */
        readonly HistoryAddResponse: {
            readonly added?: {
                /** @description Number of episodes marked watched. */
                readonly episodes?: number;
                /** @description New items added to the user's `Completed` movies list. */
                readonly movies?: number;
                /** @description New shows added to the user's library. */
                readonly shows?: number;
                readonly statuses?: readonly components["schemas"]["SyncStatusItem"][];
            };
            readonly not_found?: components["schemas"]["NotFoundReport"];
        };
        /** @description Counts of items removed plus any IDs Simkl could not match. */
        readonly HistoryRemoveResponse: {
            readonly deleted: {
                /**
                 * @description Number of individual episodes unmarked as watched. The parent show stays in the user's library.
                 * @example 4
                 */
                readonly episodes: number;
                /**
                 * @description Number of movies removed from the user's library.
                 * @example 1
                 */
                readonly movies: number;
                /**
                 * @description Number of shows removed from the user's library entirely (only counts items where you sent the show without `seasons`/`episodes`).
                 * @example 0
                 */
                readonly shows: number;
            };
            /** @description Per-type lists of input items Simkl could not match. **There is no `not_found.episodes` array** — even when you targeted specific episodes, only the parent movie/show object lands here if the lookup failed. */
            readonly not_found: {
                /** @description Input movie objects Simkl could not match. */
                readonly movies: readonly Record<string, never>[];
                /** @description Input show/anime objects Simkl could not match. */
                readonly shows: readonly Record<string, never>[];
            };
        };
        /** @description Body for `/sync/history` and `/sync/history/remove`. Items go under `movies[]`, `shows[]`, or `anime[]` — Simkl resolves anime titles correctly under either `shows[]` or `anime[]`, so match the field to your data type when known. */
        readonly HistoryRequest: {
            /** @description Array of anime entries (same shape as `shows[]`). */
            readonly anime?: readonly components["schemas"]["Show"][];
            /** @description Top-level convenience array for marking episode-level history without nesting. The server wraps each entry into a synthetic single-season show. Each item carries the same shape as items under `shows[].seasons[].episodes[]` plus the parent `show` reference. */
            readonly episodes?: readonly {
                readonly [key: string]: unknown;
            }[];
            readonly movies?: readonly components["schemas"]["Movie"][];
            readonly shows?: readonly components["schemas"]["Show"][];
        };
        /**
         * @description External and internal identifiers for an item. Pass as many as you have — Simkl resolves to the canonical record.
         * @example {
         *       "simkl": 53536,
         *       "imdb": "tt0181852",
         *       "tmdb": "296"
         *     }
         */
        readonly Ids: {
            /**
             * @description AniDB ID. Specifying just this is enough for anime lookups.
             * @example 10846
             */
            readonly anidb?: string;
            /**
             * @description AniList ID.
             * @example 21
             */
            readonly anilist?: string;
            /**
             * @description Anime-Planet slug.
             * @example one-piece
             */
            readonly animeplanet?: string;
            /**
             * @description aniSearch ID.
             * @example 2227
             */
            readonly anisearch?: string;
            /** @description Crunchyroll episode ID. */
            readonly crunchyroll?: string;
            /** @description Hulu episode ID. */
            readonly hulu?: string;
            /**
             * @description IMDb ID.
             * @example tt0181852
             */
            readonly imdb?: string;
            /**
             * @description Kitsu ID.
             * @example 12
             */
            readonly kitsu?: string;
            /**
             * @description Letterboxd slug.
             * @example the-truman-show
             */
            readonly letterboxd?: string;
            /**
             * @description LiveChart ID.
             * @example 321
             */
            readonly livechart?: string;
            /**
             * @description MyAnimeList ID.
             * @example 4246
             */
            readonly mal?: string;
            /**
             * @description Netflix movie ID.
             * @example 70210890
             */
            readonly netflix?: string;
            /**
             * @description Simkl internal ID. Most reliable.
             * @example 53536
             */
            readonly simkl?: number;
            /**
             * @description URL-safe slug returned in responses.
             * @example attack-on-titan
             */
            readonly slug?: string;
            /**
             * @description TMDb ID.
             * @example 296
             */
            readonly tmdb?: string;
            /**
             * @description Trakt slug.
             * @example john-wick-chapter-4-2023
             */
            readonly traktslug?: string;
            /**
             * @description TVDB ID or slug.
             * @example 153021
             */
            readonly tvdb?: string;
        } & {
            readonly [key: string]: unknown;
        };
        /** @description Standard movie object. See the [Standard Media Objects](/conventions/standard-media-objects) guide. */
        readonly Movie: {
            readonly ids: components["schemas"]["Ids"];
            /** @example Terminator 3: Rise of the Machines */
            readonly title?: string;
            /** @example 2003 */
            readonly year?: number;
        };
        /** @description Full movie record returned by `GET /movies/{id}`. The response shape is the same regardless of any `extended` query value — the parameter is a legacy no-op for this endpoint. Responses are Cloudflare-cached by Simkl ID. See [Null and missing values](/conventions/null-values) for the nullable-field semantics used below. */
        readonly MovieDetail: {
            /** @description Localized and alternate titles. May contain many entries for popular titles. */
            readonly alt_titles?: readonly {
                /** @description Simkl internal language code. */
                readonly lang?: number;
                readonly name?: string;
                readonly type?: components["schemas"]["AltTitleType"];
            }[];
            /** @description Production budget in USD. Type 4 null when not on file. */
            readonly budget?: number | null;
            /** @description Content rating (e.g. `PG-13`, `R`). Type 4 null when not rated for the response country. */
            readonly certification?: string | null;
            /** @description ISO 3166-1 alpha-2 production country code. */
            readonly country?: string;
            /** @description Primary director. Type 4 null when unknown. */
            readonly director?: string | null;
            /** @description Percentage of users who started watching but dropped, e.g. `"0.1%"`. Type 4 null when the metric isn't computed. */
            readonly droprate?: string | null;
            /** @description Background/hero image path. Type 4 null when no fanart on file. */
            readonly fanart?: string | null;
            /** @description Genre names. */
            readonly genres?: readonly string[];
            readonly ids: components["schemas"]["Ids"];
            /** @description ISO 639-1 language code in UPPERCASE. */
            readonly language?: string;
            /** @description Plot synopsis. Type 4 null when no overview is available. */
            readonly overview?: string | null;
            /** @description Poster image path. Compose the full URL via [Images](/conventions/images). Type 4 null when no poster on file. */
            readonly poster?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Position in Simkl's popularity ranking. Null when not ranked. */
            readonly rank?: number | null;
            /** @description Ratings keyed by source. Movies always carry `simkl` and `imdb`. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            } & {
                readonly [key: string]: components["schemas"]["ExternalRating"];
            };
            /** @description Per-country release event timeline. */
            readonly release_dates?: readonly {
                /** @description ISO 3166-1 alpha-2 country code. */
                readonly iso_3166_1: string;
                readonly results: readonly {
                    /** Format: date */
                    readonly release_date: string;
                    /** @description Release-event type: 1 = premiere, 2 = theatrical limited, 3 = theatrical wide, 4 = digital, 5 = physical, 6 = TV. */
                    readonly type: number;
                }[];
            }[];
            /**
             * Format: date
             * @description Initial release date (`YYYY-MM-DD`). Type 4 null when unknown.
             */
            readonly released?: string | null;
            /** @description Box-office revenue in USD. Type 4 null when not on file. */
            readonly revenue?: number | null;
            /** @description Runtime in minutes. Type 4 null when not on file. */
            readonly runtime?: number | null;
            /** @description Display title in the response language (defaults to English unless the request's `language` overrides it). */
            readonly title: string;
            /** @description YouTube-hosted trailers and promo clips. Type 4 null when no trailers on file. */
            readonly trailers?: readonly {
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly name?: string | null;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Max video resolution height (720, 1080, 2160). */
                readonly size?: number | null;
                /** @description YouTube video ID (not a full URL). */
                readonly youtube: string;
            }[] | null;
            /**
             * @description Always `movie` on this endpoint.
             * @enum {string}
             */
            readonly type: "movie";
            /** @description Mini media objects suggested by Simkl based on this title's viewers. */
            readonly users_recommendations?: readonly {
                readonly ids?: {
                    readonly simkl?: number;
                    readonly slug?: string;
                };
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly poster?: string | null;
                readonly title?: string;
                readonly type?: string;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly year?: number | null;
            }[];
            /** @description Release year. */
            readonly year: number;
        } & {
            readonly [key: string]: unknown;
        };
        /** @description External IDs for a movie. Pass any one or more — Simkl resolves the canonical record by walking these in priority order. `simkl` is the most reliable when you have it. */
        readonly MovieIds: {
            /** @description Letterboxd numeric ID (alternative to `letterboxd`). */
            readonly boxd?: string;
            /**
             * @description IMDb ID, e.g. `tt1375666`.
             * @example tt1375666
             */
            readonly imdb?: string;
            /** @description Letterboxd slug, e.g. `inception`. */
            readonly letterboxd?: string;
            /** @description Netflix movie ID. */
            readonly netflix?: string;
            /**
             * @description Simkl movie ID.
             * @example 472214
             */
            readonly simkl?: number;
            /**
             * @description Simkl URL slug (echoed back in responses).
             * @example inception
             */
            readonly slug?: string;
            /**
             * @description TMDb movie ID.
             * @example 27205
             */
            readonly tmdb?: string;
            /** @description Trakt movie slug, e.g. `inception-2010`. */
            readonly traktslug?: string;
        } & {
            readonly [key: string]: unknown;
        };
        /** @description Items Simkl could not match. Inspect this to surface diagnostics back to your users. Anime entries that fail to resolve land in `shows` regardless of which top-level array they were sent under — there is no separate `anime` bucket in not_found. */
        readonly NotFoundReport: {
            readonly episodes?: readonly components["schemas"]["Show"][];
            readonly movies?: readonly components["schemas"]["Movie"][];
            readonly shows?: readonly components["schemas"]["Show"][];
        };
        /** @description Body for `POST /oauth/token`. Send `grant_type=authorization_code` plus the `code` you received at `redirect_uri`. Either `client_secret` (standard flow) or `code_verifier` (PKCE) must be present. */
        readonly OAuthTokenRequest: {
            /** @description Your application's client_id. */
            readonly client_id: string;
            /** @description Your application's `client_secret`. Confidential flow only — mutually exclusive with `code_verifier`. Public clients (mobile / SPA / desktop) MUST NOT embed this value in shipped code; use the [PKCE flow](/api-reference/oauth-pkce) instead. */
            readonly client_secret?: string;
            /** @description Authorization code returned to your `redirect_uri`. */
            readonly code: string;
            /** @description PKCE code verifier (43–128 unreserved characters). Required on the PKCE flow — mutually exclusive with `client_secret`. Send the **original verifier**; Simkl re-derives the SHA-256 challenge and matches it against the `code_challenge` you sent on `/oauth/authorize`. On mismatch the response is `401 secret_error` with `"PKCE verification failed"` in the message field. */
            readonly code_verifier?: string;
            /**
             * @default authorization_code
             * @enum {string}
             */
            readonly grant_type: "authorization_code";
            /**
             * Format: uri
             * @description URL where the user was sent back with the `code`. Required on the confidential flow. On PKCE, required only if you sent one to `/oauth/authorize`. When sent, must match a URL registered for the app **byte-for-byte** (scheme, host, port, path, trailing slash, casing).
             * @example https://yourdomain.com/oauth.html
             */
            readonly redirect_uri?: string;
        } & (unknown | unknown);
        /** @description Successful response from `POST /oauth/token`. Carries `access_token`, `token_type: bearer`, `scope: public`, and `expires_in: 157680000` (5 years). Notable omission vs RFC 6749 §5.1: no `refresh_token` — Simkl tokens are long-lived but not refreshable. A 401 on a subsequent authenticated call means the user revoked the app; re-run OAuth. */
        readonly OAuthTokenResponse: {
            /**
             * @description Long-lived bearer token. Save it securely; there is no refresh-token equivalent.
             * @example abc123def456
             */
            readonly access_token: string;
            /**
             * @description Token lifetime in seconds (RFC 6749 §5.1). Always `157680000` (about 5 years). The value is effectively infinite for practical session lengths — Simkl tokens remain valid until the user revokes the app from [Connected Apps settings](https://simkl.com/settings/connected-apps/). There is no `refresh_token`; if a 401 arrives before this lifetime expires, the user revoked your app — re-run the OAuth flow.
             * @example 157680000
             */
            readonly expires_in: number;
            /**
             * @description Currently always `public`. Simkl does not have a scope system — tokens implicitly grant all permissions the user has approved for the app. The `scope` field is a placeholder kept for compatibility with OAuth 2.0 token-response shape; ignore its value.
             * @example public
             * @enum {string}
             */
            readonly scope: "public";
            /**
             * @description Always `bearer` (lowercase, despite RFC 6750's canonical `Bearer` capitalization). Use case-insensitive matching when comparing.
             * @example bearer
             */
            readonly token_type: string;
        };
        /** @description Step 1 response from `GET /oauth/pin`. Display `user_code`, point the user at `verification_uri`, and poll `GET /oauth/pin/{user_code}` every `interval` seconds until `expires_in` elapses. */
        readonly PinCodeResponse: {
            readonly device_code?: string;
            /** @example 900 */
            readonly expires_in?: number;
            /** @example 5 */
            readonly interval?: number;
            /** @example OK */
            readonly result?: string;
            /** @example 5G6JAH */
            readonly user_code?: string;
            /**
             * @description Where the user enters `user_code`. RFC 8628 §3.2 spelling. Read this field.
             * @example https://simkl.com/pin
             */
            readonly verification_uri?: string;
            /**
             * @description Alias for `verification_uri` — same value, kept for back-compat. New code should read `verification_uri`.
             * @example https://simkl.com/pin
             */
            readonly verification_url?: string;
        };
        /** @description PIN flow polling response after the user has entered the code. */
        readonly PinPollComplete: {
            readonly access_token?: string;
            /** @example OK */
            readonly result?: string;
        };
        /** @description PIN flow polling response while waiting for the user to enter the code. */
        readonly PinPollPending: {
            /** @example Authorization pending */
            readonly message?: string;
            /** @example KO */
            readonly result?: string;
        };
        /** @description A saved (paused) playback session. */
        readonly PlaybackSession: {
            readonly anime?: components["schemas"]["Anime"];
            readonly episode?: components["schemas"]["Episode"];
            /** @description Internal playback session ID. Use to delete via DELETE /sync/playback/{id}. */
            readonly id?: number;
            readonly movie?: components["schemas"]["Movie"];
            /** @description Saved progress percentage 0–100. */
            readonly progress?: number;
            readonly show?: components["schemas"]["Show"];
            /** Format: date-time */
            readonly watched_at?: string;
        };
        /**
         * Item from ?param=new (with rank + ratings)
         * @description Items returned when you call `/tv/premieres/new` or `/anime/premieres/new`. Includes `rank` and `ratings` on top of the base fields. Anime items also carry `anime_type`.
         */
        readonly PremieresNewItem: {
            /**
             * @description Anime catalog items only. Catalog format.
             * @enum {string}
             */
            readonly anime_type?: "tv" | "movie" | "ova" | "ona" | "special" | "music";
            /**
             * @description Release date as an ISO-8601 timestamp with timezone offset. TV uses `-05:00`, anime uses `+09:00` (Japan time).
             * @example 2026-05-18T00:00:00-05:00
             */
            readonly date: string;
            /** @description `simkl_id` and `slug` are always present. */
            readonly ids: {
                readonly simkl_id: number;
                readonly slug: string;
            };
            /** @description Type 4 null — no poster on file. See [Null and missing values](/conventions/null-values#type-4). When present, it's an image path fragment — build the full URL using the patterns in [Image conventions](/conventions/images) (e.g. `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`). */
            readonly poster?: string | null;
            /** @description Type 4 null — title isn't ranked yet. See [Null and missing values](/conventions/null-values#type-4). When present, the Simkl popularity rank (lower is more popular). */
            readonly rank?: number | null;
            /** @description Aggregate ratings. Always carries `simkl`. TV items carry `imdb`; anime items carry `mal`. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly mal?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            };
            /** @description Display title. */
            readonly title: string;
            /**
             * @description simkl.com URL relative to the root, with the slug appended. Non-ASCII characters in the slug come URL-encoded — don't encode them a second time.
             * @example /tv/2750099/you%E2%80%99re-killing-me
             */
            readonly url: string;
            /** @description Type 4 null — release date isn't known yet. See [Null and missing values](/conventions/null-values#type-4). Otherwise the premiere year as an integer. */
            readonly year?: number | null;
        };
        /** Premieres response */
        readonly PremieresResponse: readonly components["schemas"]["PremieresNewItem"][] | readonly components["schemas"]["PremieresSoonItem"][];
        /**
         * Item from ?param=soon (no rank or ratings)
         * @description Items returned when you call `/tv/premieres/soon` (or any path value other than `new`), or the anime equivalent. These titles haven't aired yet — the `rank` and `ratings` fields are absent entirely (not just `null`). Anime items carry `anime_type`.
         */
        readonly PremieresSoonItem: {
            /**
             * @description Anime catalog items only. Catalog format.
             * @enum {string}
             */
            readonly anime_type?: "tv" | "movie" | "ova" | "ona" | "special" | "music";
            /**
             * @description Release date as an ISO-8601 timestamp with timezone offset. TV uses `-05:00`, anime uses `+09:00` (Japan time).
             * @example 2026-05-18T00:00:00-05:00
             */
            readonly date: string;
            /** @description `simkl_id` and `slug` are always present. */
            readonly ids: {
                readonly simkl_id: number;
                readonly slug: string;
            };
            /** @description Type 4 null — no poster on file. See [Null and missing values](/conventions/null-values#type-4). When present, it's an image path fragment — build the full URL using the patterns in [Image conventions](/conventions/images) (e.g. `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`). */
            readonly poster?: string | null;
            /** @description Display title. */
            readonly title: string;
            /**
             * @description simkl.com URL relative to the root, with the slug appended. Non-ASCII characters in the slug come URL-encoded — don't encode them a second time.
             * @example /tv/2750099/you%E2%80%99re-killing-me
             */
            readonly url: string;
            /** @description Type 4 null — release date isn't known yet. See [Null and missing values](/conventions/null-values#type-4). Otherwise the premiere year as an integer. */
            readonly year?: number | null;
        };
        readonly RankedExternalRating: components["schemas"]["ExternalRating"] & {
            /** @description Rank in the source's ordering (lower = better). */
            readonly rank?: number;
        };
        readonly RatingItem: {
            readonly ids: components["schemas"]["Ids"];
            /** Format: date-time */
            readonly rated_at?: string;
            readonly rating: number;
        };
        /** @description Request body for adding/updating ratings. Each item must include `rating` (1–10 integer). To unset a rating without re-rating, use [`POST /sync/ratings/remove`](/api-reference/simkl/remove-ratings) instead. Items go under `movies[]`, `shows[]`, or `anime[]` — Simkl resolves anime titles correctly under either `shows[]` or `anime[]`, so match the field to your data type when known. */
        readonly RatingsAddRequest: {
            /** @description Array of anime entries (same shape as `shows[]`). */
            readonly anime?: readonly components["schemas"]["RatingItem"][];
            readonly movies?: readonly components["schemas"]["RatingItem"][];
            readonly shows?: readonly components["schemas"]["RatingItem"][];
        };
        /** @description Response from `POST /sync/ratings`. */
        readonly RatingsAddResponse: {
            readonly added?: {
                readonly movies?: number;
                readonly shows?: number;
                readonly statuses?: readonly components["schemas"]["SyncStatusItem"][];
            };
            readonly not_found?: components["schemas"]["NotFoundReport"];
        };
        /** @description Request body for removing ratings. The `rating` field is not needed — identify items by `ids` (or `title` + `year`), and Simkl clears any rating set on them. To set or change a rating, use [`POST /sync/ratings`](/api-reference/simkl/add-ratings) instead. Items go under `movies[]`, `shows[]`, or `anime[]` — Simkl resolves anime titles correctly under either `shows[]` or `anime[]`, so match the field to your data type when known. */
        readonly RatingsRemoveRequest: {
            /** @description Array of anime entries (same shape as `shows[]`). */
            readonly anime?: readonly components["schemas"]["RatingItem"][];
            readonly movies?: readonly components["schemas"]["RatingItem"][];
            readonly shows?: readonly components["schemas"]["RatingItem"][];
        };
        /** @description Counts of ratings cleared plus any IDs Simkl could not match. */
        readonly RatingsRemoveResponse: {
            readonly deleted: {
                /**
                 * @description Number of movies for which a rating was cleared (or that matched but had no rating to begin with — the counter increments unconditionally on successful match).
                 * @example 1
                 */
                readonly movies: number;
                /**
                 * @description Number of shows or anime for which a rating was cleared. Anime is folded under `shows` (same as on `POST /sync/ratings`).
                 * @example 0
                 */
                readonly shows: number;
            };
            /** @description Per-type lists of input items Simkl could not match. No `anime` key — anime is folded under `shows`. */
            readonly not_found: {
                /** @description Input movie objects Simkl could not match. */
                readonly movies: readonly Record<string, never>[];
                /** @description Input show/anime objects Simkl could not match. */
                readonly shows: readonly Record<string, never>[];
            };
        };
        /** @description Body for `/sync/ratings` and `/sync/ratings/remove`. The `rating` field on each item is required for /sync/ratings, ignored for /sync/ratings/remove. */
        readonly RatingsRequest: {
            readonly anime?: readonly components["schemas"]["RatingItem"][];
            readonly movies?: readonly components["schemas"]["RatingItem"][];
            readonly shows?: readonly components["schemas"]["RatingItem"][];
        };
        /** @description Metadata about the user's most recently watched item. Returned by `GET /users/recently-watched-background/{user_id}` when called WITHOUT the `?image=` query param. The `poster` and `fanart` fields are catalog image keys (the on-disk path prefix) — to render the actual JPG, either call the same endpoint again with `?image=poster` (or `?image=fanart`) to get a 302 redirect to the JPG, or concatenate manually: `https://simkl.net/posters/<poster>_0.jpg` / `https://simkl.net/fanart/<fanart>_0.jpg`. */
        readonly RecentlyWatchedBackground: {
            /**
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). When present, the fanart image key — render as `https://simkl.net/fanart/<this>_0.jpg`.
             * @example 17/17465fanartkey
             */
            readonly fanart?: string | null;
            /**
             * @description Simkl id of the most recently watched item.
             * @example 17465
             */
            readonly id: number;
            /**
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). When present, the poster image key (e.g. `"17/17465abcd"`) — render as `https://simkl.net/posters/<this>_0.jpg`.
             * @example 17/17465posterkey
             */
            readonly poster?: string | null;
            /**
             * @description Display title of the most recently watched item.
             * @example Game of Thrones
             */
            readonly title: string;
            /**
             * Format: uri
             * @description Canonical `simkl.com/<type>/<id>/<slug>` URL — drop into a card heading or share button.
             * @example https://simkl.com/tv/17465/game-of-thrones
             */
            readonly url: string;
        };
        /**
         * @description Request body for the four scrobble endpoints. Send exactly one of `movie`, `show`+`episode`, or `anime`+`episode` — all keys are singular objects (one item per request). For batch sync writes the keys are plural arrays: see [`/sync/history`](/api-reference/simkl/add-to-history) etc. `progress` is required for `/scrobble/start`, `/scrobble/pause`, and `/scrobble/stop`; on `/scrobble/checkin` it is optional and ignored server-side.
         *
         *     **Anime under `show`?** Yes — if you don't know whether a title is anime (e.g. you only have TMDB/TVDB data), send it under `show` and Simkl resolves it to the correct catalog automatically. The `anime` key is only needed when you want to pass `anidb` / `mal` / `anilist` IDs that don't exist at the TV-show level.
         */
        readonly ScrobbleBody: {
            /** @description Anime reference. Pair with `episode` for series; an `anime` alone (no `episode`) is treated as an anime movie / OVA. */
            readonly anime?: {
                readonly ids: components["schemas"]["AnimeIds"];
                /** @example Shingeki no Kyojin */
                readonly title?: string;
                /** @example 2013 */
                readonly year?: number;
            };
            /** @description Episode identifier. Use `season` + `number`, OR `ids` with a `tvdb` / `anidb` episode ID. If both are sent, `episode.ids` takes precedence (matches Plex-style integrations that have an episode ID but no season/number mapping). */
            readonly episode?: {
                readonly ids?: components["schemas"]["EpisodeIds"];
                /**
                 * @description Episode number within the season.
                 * @example 3
                 */
                readonly number?: number;
                /**
                 * @description Season number. `0` is the specials season.
                 * @example 1
                 */
                readonly season?: number;
            } & (unknown | unknown);
            /** @description Movie reference. Use `ids` (any one external ID) and optionally `title` / `year`. Movies have no `episode` block. */
            readonly movie?: {
                readonly ids: components["schemas"]["MovieIds"];
                /** @example Inception */
                readonly title?: string;
                /** @example 2010 */
                readonly year?: number;
            };
            /**
             * Format: float
             * @description Playback percentage 0-100. Up to 2 decimals. Required for `/scrobble/start`, `/scrobble/pause`, `/scrobble/stop`. Optional (and ignored) for `/scrobble/checkin`.
             */
            readonly progress?: number;
            /** @description TV show reference (must be paired with `episode`). */
            readonly show?: {
                readonly ids: components["schemas"]["ShowIds"];
                /** @example Stranger Things */
                readonly title?: string;
                /** @example 2016 */
                readonly year?: number;
            };
        } & (unknown | unknown | unknown);
        /** @description Response for `/scrobble/start`, `/scrobble/pause`, and `/scrobble/stop`. */
        readonly ScrobbleResponse: {
            /**
             * @description `start` for /start, `pause` for /pause and for /stop with progress<80, `scrobble` for /stop with progress≥80 (item marked watched).
             * @enum {string}
             */
            readonly action?: "start" | "pause" | "scrobble";
            readonly anime?: components["schemas"]["Anime"];
            readonly episode?: components["schemas"]["Episode"];
            readonly movie?: components["schemas"]["Movie"];
            /** @description Echo of the request progress, normalized. */
            readonly progress?: number;
            readonly show?: components["schemas"]["Show"];
            /** @description Internal session ID. */
            readonly sid?: string;
            /** @description For anime: original TVDB episode number when AniDB mapping differs. */
            readonly tvdb_number?: number;
            /** @description For anime: original TVDB season number when AniDB mapping differs. */
            readonly tvdb_season?: number;
        };
        /** @description Matched episode metadata. Present only on `type: "episode"` responses. */
        readonly SearchByFileEpisodeBlock: {
            /** @description Episode number within the season. */
            readonly episode: number;
            readonly ids: components["schemas"]["SearchByFileEpisodeIds"];
            /** @description `true` when the input filename was multi-part and `part > 1` selected this episode. */
            readonly multipart: boolean;
            /** @description Season number. */
            readonly season: number;
            /** @description Episode title. */
            readonly title: string;
        };
        /** @description Episode IDs — just the Simkl episode ID. Cross-source IDs sit on the parent show. */
        readonly SearchByFileEpisodeIds: {
            /** @description Simkl episode ID. Use with `/tv/episodes/{id}` or `/anime/episodes/{id}`. */
            readonly simkl: number;
        };
        /**
         * Episode match
         * @description Filename matched a TV/anime episode. Carries both the show (parent) and the specific matched episode.
         */
        readonly SearchByFileEpisodeMatch: {
            readonly episode: components["schemas"]["SearchByFileEpisodeBlock"];
            readonly show: components["schemas"]["SearchByFileShowBlock"];
            /**
             * @description Discriminator — pinned to `"episode"` for this variant. (enum property replaced by openapi-typescript)
             * @enum {string}
             */
            readonly type: "episode";
        };
        /** @description Movie metadata. */
        readonly SearchByFileMovieBlock: {
            readonly ids: components["schemas"]["SearchByFileShowIds"];
            readonly title: string;
            readonly year: number;
        };
        /**
         * Movie match
         * @description Filename matched a movie.
         */
        readonly SearchByFileMovieMatch: {
            readonly movie: components["schemas"]["SearchByFileMovieBlock"];
            /**
             * @description Discriminator — pinned to `"movie"` for this variant. (enum property replaced by openapi-typescript)
             * @enum {string}
             */
            readonly type: "movie";
        };
        /** @description Show metadata (TV or anime). */
        readonly SearchByFileShowBlock: {
            readonly ids: components["schemas"]["SearchByFileShowIds"];
            readonly title: string;
            readonly year: number;
        };
        /** @description Show / movie IDs returned by Simkl's link database. `simkl` is always present; other keys appear when a link record exists. Common keys: `imdb`, `tmdb`/`tmdbtv`, `tvdb`/`tvdbslug`, `trakttvslug`/`traktmslug`, plus anime-specific `mal`, `anidb`, `anilist`, `kitsu`, `crunchyroll`, `animeplanet`, `anisearch`, `livechart`. Movies also see `letterslug` (Letterboxd), `tvdbm`/`tvdbmslug`, `boxd`, `moviedb`. See [Supported ID keys](/conventions/standard-media-objects#supported-id-keys). */
        readonly SearchByFileShowIds: {
            /** @description Canonical Simkl ID. */
            readonly simkl: number;
        } & {
            readonly [key: string]: unknown;
        };
        /**
         * Show match
         * @description Filename matched a show but no specific episode could be identified (rare — usually parser confidence dropped).
         */
        readonly SearchByFileShowMatch: {
            readonly show: components["schemas"]["SearchByFileShowBlock"];
            /**
             * @description Discriminator — pinned to `"show"` for this variant. (enum property replaced by openapi-typescript)
             * @enum {string}
             */
            readonly type: "show";
        };
        /** @description Identifiers returned inside each `/search/id` result item. The server returns ONLY `simkl` and `slug` here — even when you queried by `imdb`, `tmdb`, `tvdb`, `mal`, etc., the response does NOT echo the input ID back in this block. To get the full canonical external-ID set for the matched record, follow up with the per-type detail endpoint ([`GET /movies/{simkl}`](/api-reference/simkl/get-movie), [`GET /tv/{simkl}`](/api-reference/simkl/get-tv-show), [`GET /anime/{simkl}`](/api-reference/simkl/get-anime)) — those carry the full ID set. */
        readonly SearchByIdResultIds: {
            /**
             * @description Canonical Simkl id of the matched record.
             * @example 472214
             */
            readonly simkl: number;
            /**
             * @description URL slug for `https://simkl.com/<type>/<simkl>/<slug>` deep links.
             * @example inception
             */
            readonly slug: string;
        };
        /** @description Result item from `GET /search/id`. Returned inside the top-level `SearchByIdResponse` array. */
        readonly SearchByIdResultItem: {
            /** @description Only present on `type: anime` items. Distinguishes the anime catalog format (`tv`, `movie`, `ova`, `ona`, `special`, `music video`). */
            readonly anime_type?: components["schemas"]["AnimeFormat"];
            readonly ids: components["schemas"]["SearchByIdResultIds"];
            /** @description Only present on `type: anime` items when Simkl has MAL metadata on file. `{id, type}` echoes the MyAnimeList record this entry maps to. */
            readonly mal?: {
                /** @description MyAnimeList numeric id. */
                readonly id?: number;
                /** @description MAL's own type taxonomy (e.g. `tv`, `movie`, `ova`, `special`). */
                readonly type?: string;
            };
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Poster image path. See [Images](/conventions/images) for how to build the URL. */
            readonly poster?: string | null;
            /**
             * @description Release / airing status. `released` / `upcoming` apply to movies; `ended` / `aired` / `tba` apply to TV and anime. Note this enum is broader than the closed `{tba, ended, airing}` set the detail endpoints (`/tv/{id}`, `/anime/{id}`) use — `/search/id` is built on a different code path.
             * @enum {string}
             */
            readonly status: "released" | "upcoming" | "ended" | "aired" | "tba";
            /** @description Display title in the canonical (often non-English) form. For an English-localized title use the per-type detail endpoint. */
            readonly title: string;
            /** @description Total episode count. **Omitted for movies** (only present on `type: tv` and `type: anime`). */
            readonly total_episodes?: number;
            /**
             * @description Catalog category. Determines which detail endpoint to call next (`/movies/{id}` vs `/tv/{id}` vs `/anime/{id}`).
             * @enum {string}
             */
            readonly type: "movie" | "tv" | "anime";
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly year?: number | null;
        };
        /**
         * Anime result
         * @description One anime search result. `endpoint_type` is the constant `"anime"`. `title_romaji` and `type` are always present on anime items; `title_en` is only present when an English-localized title is on file. Extended fields (`all_titles`, `url`, `ep_count`, `rank`, `status`, `ratings`) only appear when the call includes `extended=full`.
         */
        readonly SearchByTextAnimeItem: {
            /** @description Aliases / localized variants. Extended mode only, and only when the catalog has more than one title. */
            readonly all_titles?: readonly string[];
            /**
             * @description Constant for anime search results. (enum property replaced by openapi-typescript)
             * @enum {string}
             */
            readonly endpoint_type: "anime";
            /** @description Total episode count. **Type 4 null** — `null` when no count is on file yet. See [Null and missing values](/conventions/null-values). */
            readonly ep_count?: number | null;
            readonly ids: components["schemas"]["SearchByTextIds"];
            /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. **Type 4 null** — `null` when no poster image is on file. See [Null and missing values](/conventions/null-values). */
            readonly poster: string | null;
            /** @description Simkl popularity rank. **Type 4 null** — `null` when the item is not yet ranked or the catalog sentinel value (≥ 999999) is present. See [Null and missing values](/conventions/null-values). */
            readonly rank?: number | null;
            /** @description External-source ratings block. Each sub-key is present only when the corresponding rating record exists. `mal` carries an extra `rank` field — see RankedExternalRating. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly mal?: components["schemas"]["RankedExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            };
            /**
             * @description Airing status (extended mode only).
             * @enum {string}
             */
            readonly status?: "tba" | "ended" | "airing";
            readonly title: string;
            /** @description English-localized title. Optional even on anime — only present when one is on file. */
            readonly title_en?: string;
            /** @description Romaji title slot — currently mirrors `title` for every anime item. Always present on anime results. */
            readonly title_romaji: string;
            /**
             * @description Anime catalog type. Always lowercase.
             * @enum {string}
             */
            readonly type: "tv" | "movie" | "ova" | "ona" | "special" | "music";
            /** @description Relative simkl.com URL. Extended mode only. */
            readonly url?: string;
            readonly year: number;
        };
        /** @description ID block returned on every search result item. `simkl_id` and `slug` are always present; `tmdb` is only present when a TMDB link record exists for the title. */
        readonly SearchByTextIds: {
            /** @description Canonical Simkl ID for the title. */
            readonly simkl_id: number;
            /** @description URL slug parsed from the simkl.com canonical URL (everything after the last `/`). Response-only — never send on requests. */
            readonly slug: string;
            /** @description TMDB ID, when a link record exists. For TV/anime this is the TMDB TV ID; for movies it's the TMDB movie ID. */
            readonly tmdb?: string;
        };
        /**
         * Movie result
         * @description One movie search result. `endpoint_type` is the constant `"movies"` (plural even though the path is `/search/movie`). Extended fields (`all_titles`, `url`, `rank`, `ratings`) only appear when the call includes `extended=full`.
         */
        readonly SearchByTextMovieItem: {
            /** @description Aliases / localized variants. Extended mode only, and only when the catalog has more than one title. */
            readonly all_titles?: readonly string[];
            /**
             * @description Constant for movie search results. (enum property replaced by openapi-typescript)
             * @enum {string}
             */
            readonly endpoint_type: "movies";
            readonly ids: components["schemas"]["SearchByTextIds"];
            /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. **Type 4 null** — `null` when no poster image is on file. See [Null and missing values](/conventions/null-values). */
            readonly poster: string | null;
            /** @description Simkl popularity rank. **Type 4 null** — `null` when the item is not yet ranked or the catalog sentinel value (≥ 999999) is present. See [Null and missing values](/conventions/null-values). */
            readonly rank?: number | null;
            /** @description External-source ratings block. Each sub-key is present only when the corresponding rating record exists. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            };
            readonly title: string;
            /** @description Relative simkl.com URL. Extended mode only. */
            readonly url?: string;
            readonly year: number;
        };
        /**
         * TV result
         * @description One TV search result. `endpoint_type` is the constant `"tv"`. Extended fields (`url`, `ep_count`, `rank`, `status`, `ratings`) only appear when the call includes `extended=full`.
         */
        readonly SearchByTextTVItem: {
            /**
             * @description Constant for TV search results. (enum property replaced by openapi-typescript)
             * @enum {string}
             */
            readonly endpoint_type: "tv";
            /** @description Total episode count. **Type 4 null** — `null` when no count is on file yet. See [Null and missing values](/conventions/null-values). */
            readonly ep_count?: number | null;
            readonly ids: components["schemas"]["SearchByTextIds"];
            /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. **Type 4 null** — `null` when no poster image is on file. See [Null and missing values](/conventions/null-values). */
            readonly poster: string | null;
            /** @description Simkl popularity rank. **Type 4 null** — `null` when the item is not yet ranked or the catalog sentinel value (≥ 999999) is present. See [Null and missing values](/conventions/null-values). */
            readonly rank?: number | null;
            /** @description External-source ratings block. Each sub-key is present only when the corresponding rating record exists. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            };
            /**
             * @description Airing status (extended mode only).
             * @enum {string}
             */
            readonly status?: "tba" | "ended" | "airing";
            readonly title: string;
            /** @description Relative simkl.com URL. Extended mode only. */
            readonly url?: string;
            readonly year: number;
        };
        /**
         * Single item (no limit)
         * @description Single random item — returned when `limit` is omitted. Service-specific keys (`{service}_id`, `{service}_url`) are included when `service != simkl` AND the matched title has a link record for that service.
         */
        readonly SearchRandomItem: {
            /** @description Crunchyroll slug — present when `service=crunchy` and link exists. */
            readonly crunchy_id?: string;
            /**
             * Format: uri
             * @description Crunchyroll watch URL — present when `service=crunchy` and link exists.
             */
            readonly crunchy_url?: string;
            /** @description Hulu title ID — present when `service=hulu` and link exists. */
            readonly hulu_id?: string;
            /**
             * Format: uri
             * @description Hulu watch URL — present when `service=hulu` and link exists.
             */
            readonly hulu_url?: string;
            /** @description Netflix title ID — present when `service=netflix` and the title has a Netflix link. */
            readonly netflix_id?: string;
            /**
             * Format: uri
             * @description Netflix watch URL — present when `service=netflix` and link exists.
             */
            readonly netflix_url?: string;
            /** @description Simkl ID of the random title. */
            readonly simkl_id: number;
            /**
             * Format: uri
             * @description Canonical Simkl URL (with slug).
             */
            readonly simkl_url: string;
        } & {
            readonly [key: string]: unknown;
        };
        /**
         * Array of items (limit set)
         * @description Array form — returned when `limit` is set. Capped server-side at 50.
         */
        readonly SearchRandomItemArray: readonly components["schemas"]["SearchRandomItem"][];
        /**
         * No matches
         * @description Returned (status 200) when no item matches the supplied filters.
         */
        readonly SearchRandomNotFound: {
            /**
             * @description Constant `"not_found"`.
             * @enum {string}
             */
            readonly error: "not_found";
        };
        /** @description Standard show object. May include nested seasons/episodes for partial sync. */
        readonly Show: {
            readonly ids: components["schemas"]["Ids"];
            readonly seasons?: readonly {
                readonly episodes?: readonly components["schemas"]["Episode"][];
                readonly number?: number;
            }[];
            /** @example The Walking Dead */
            readonly title?: string;
            /** @example 2010 */
            readonly year?: number;
        };
        /** @description Full TV show record returned by `GET /tv/{id}`. Cloudflare-cached by Simkl ID. The `extended` query param is a legacy no-op here. */
        readonly ShowDetail: {
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Recurring airing schedule (day-of-week, time, timezone). Fields vary; expect at least the broadcasting day for ongoing shows. */
            readonly airs?: {
                readonly [key: string]: unknown;
            } | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly certification?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). ISO 3166-1 alpha-2 country of origin. */
            readonly country?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly droprate?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly fanart?: string | null;
            /**
             * Format: date
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Series premiere date.
             */
            readonly first_aired?: string | null;
            readonly genres?: readonly string[];
            readonly ids: components["schemas"]["Ids"];
            /**
             * Format: date
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Date of the most recently aired episode.
             */
            readonly last_aired?: string | null;
            /** @description Originating network or streamer (e.g. `HBO`, `Netflix`). Type 4 null when unknown. */
            readonly network?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly overview?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly poster?: string | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly rank?: number | null;
            /** @description Ratings keyed by source. TV shows always carry `simkl` and `imdb`. */
            readonly ratings?: {
                readonly imdb?: components["schemas"]["ExternalRating"];
                readonly simkl?: components["schemas"]["ExternalRating"];
            } & {
                readonly [key: string]: components["schemas"]["ExternalRating"];
            };
            /** @description Episode runtime in minutes (most common length). Type 4 null when unknown. */
            readonly runtime?: number | null;
            /**
             * @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Production lifecycle bucket. **Closed set** of three values; the value is computed from the catalog's `Status` column plus the next-release timestamp at request time:
             *
             *     - `tba` — air date is in the future (next-release timestamp > now)
             *     - `ended` — catalog status is `Ended`
             *     - `airing` — everything else (currently releasing, ongoing, hiatus)
             *
             *     Note this is the **detail-endpoint** status. Listing endpoints (/anime/airing, /anime/best, etc.) use a wider enum from `::` (`returning series`, `ongoing`, `released`, `canceled`, `planned`, `in production`, `post production`, `rumored`, `upcoming`) — different shape, document separately.
             * @enum {string|null}
             */
            readonly status?: "tba" | "ended" | "airing" | null;
            readonly title: string;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Total episode count across all aired and announced seasons. */
            readonly total_episodes?: number | null;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
            readonly trailers?: readonly {
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly name?: string | null;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly size?: number | null;
                readonly youtube?: string;
            }[] | null;
            /**
             * @description Always `show` on this endpoint. (The canonical media type for TV records is `show` — `tv` is reserved for the URL/route segment.) Live-verified 2026-05-14.
             * @enum {string}
             */
            readonly type: "show";
            readonly users_recommendations?: readonly {
                readonly ids?: {
                    readonly simkl?: number;
                    readonly slug?: string;
                };
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly poster?: string | null;
                readonly title?: string;
                readonly type?: string;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly year?: number | null;
            }[];
            /** @description First-aired year. */
            readonly year: number;
            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). Display-friendly range like `2008-2013`, or `2011-` for ongoing. */
            readonly year_start_end?: string | null;
        } & {
            readonly [key: string]: unknown;
        };
        /** @description External IDs for a TV show. Pass any one or more. */
        readonly ShowIds: {
            /** @description Hulu show ID. */
            readonly hulu?: string;
            /**
             * @description IMDb ID, e.g. `tt4574334`.
             * @example tt4574334
             */
            readonly imdb?: string;
            /** @description MyDramaList slug or ID. */
            readonly mdl?: string;
            /** @description Netflix show ID. */
            readonly netflix?: string;
            /**
             * @description Simkl show ID.
             * @example 548312
             */
            readonly simkl?: number;
            /**
             * @description Simkl URL slug (echoed back in responses).
             * @example stranger-things
             */
            readonly slug?: string;
            /**
             * @description TMDb show ID.
             * @example 66732
             */
            readonly tmdb?: string;
            /** @description Trakt show slug. */
            readonly traktslug?: string;
            /** @description TV.com ID. */
            readonly tvcom?: string;
            /**
             * @description TVDB show ID (integer) or slug (string).
             * @example 305288
             */
            readonly tvdb?: string;
            /** @description Zap2it ID. */
            readonly zap2it?: string;
        } & {
            readonly [key: string]: unknown;
        };
        /** @description Per-item result of a sync write. */
        readonly SyncStatusItem: {
            /** @description Echo of the input item. */
            readonly request?: Record<string, never>;
            readonly response?: {
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly anime_type?: string | null;
                /** @enum {string} */
                readonly simkl_type?: "movie" | "tv" | "anime";
                /**
                 * @description Resulting list status.
                 * @enum {string}
                 */
                readonly status?: "watching" | "plantowatch" | "hold" | "dropped" | "completed" | "removed";
            };
            /** @description Present when a rewatch session was created or resumed by this call. Use this value on subsequent writes to update the same session. */
            readonly rewatch_id?: number;
            /**
             * @description Lifecycle state of the rewatch session referenced by `rewatch_id`. Writable values: `active`, `closed`, and (movies only) `completed`. For TV / anime, `completed` is silently clamped to `closed` — only coverage of every aired regular episode (specials in season 0 don't count) promotes a show session to `completed`. A `closed` write against a coverage-earned `completed` session is a no-op. Resuming a finished session without `rewatch_id` requires a `last_watched_at` / `watched_at` that pinpoints the target row; bare `is_rewatch: true` (no `rewatch_status`) always targets the singleton `active` session. See [Rewatches guide → Session states](/guides/rewatches#session-states).
             * @enum {string}
             */
            readonly rewatch_status?: "active" | "completed" | "closed";
        };
        /**
         * Trending — combined response
         * @description Returned by `/discover/trending/{file}.json`. Three arrays of trending items, one per category. Each category is independently ranked.
         */
        readonly TrendingCombinedResponse: {
            readonly anime: readonly components["schemas"]["TrendingItem"][];
            readonly movies: readonly components["schemas"]["TrendingItem"][];
            readonly tv: readonly components["schemas"]["TrendingItem"][];
        };
        /**
         * Trending entry
         * @description A single trending entry. Used by `/discover/trending/*` and `/discover/dvd/*` files. Per-type fields: TV / anime carry `total_episodes` + `network`; movies carry `dvd_date` + `theater`; anime additionally carries `anime_type`.
         */
        readonly TrendingItem: {
            /**
             * @description **Anime only.**
             * @enum {string}
             */
            readonly anime_type?: "tv" | "movie" | "ova" | "ona" | "special" | "music";
            /** @example us */
            readonly country?: string;
            /**
             * @description Percentage of users who dropped, pre-formatted (e.g. `"1.6%"`).
             * @example 0.2%
             */
            readonly drop_rate?: string;
            /** @description **Movies only.** `MM/DD/YYYY` DVD/Blu-ray release date. */
            readonly dvd_date?: string;
            readonly fanart?: string;
            readonly genres?: readonly string[];
            /** @description External and Simkl IDs for the item. Trending entries carry the richest ID set in the API — expect 8+ keys per item including platform-specific slug variants. Additional slug variants (`letterslug`, `traktmslug`, `tvdbslug`, `trakttvslug`, `mdlslug`, etc.) may appear on items that have those platform links — the response is permissive. */
            readonly ids: {
                /** @description AniDB ID. */
                readonly anidb?: string;
                /** @description AniList ID. */
                readonly anilist?: string;
                /** @description IMDb ID (`tt…`). */
                readonly imdb?: string;
                /** @description Kitsu ID. */
                readonly kitsu?: string;
                /** @description MyAnimeList ID. */
                readonly mal?: string;
                /** @description Canonical Simkl ID. */
                readonly simkl_id: number;
                /** @description Simkl URL slug. */
                readonly slug: string;
                /** @description TMDB ID. */
                readonly tmdb?: string;
                /** @description TVDB ID. */
                readonly tvdb?: string;
            } & {
                readonly [key: string]: unknown;
            };
            /** @description Pre-formatted summary line for display (e.g. `'March 15, 2026 • Budget $200M • Box office $660M'`). */
            readonly metadata?: string;
            /** @description **TV / anime only.** Broadcasting network. */
            readonly network?: string;
            readonly overview?: string;
            readonly plan_to_watch?: number;
            readonly poster?: string;
            readonly rank: number;
            readonly ratings?: {
                readonly [key: string]: components["schemas"]["ExternalRating"];
            };
            /**
             * @description `MM/DD/YYYY` format (different from calendar files which use `YYYY-MM-DD`).
             * @example 03/15/2026
             */
            readonly release_date?: string;
            /** @example 2h 37m */
            readonly runtime?: string;
            /** @description Title status (e.g. `ended`, `ongoing`). */
            readonly status?: string;
            /** @description **Movies only.** `MM/DD/YYYY` theatrical release date. */
            readonly theater?: string;
            /** @example Project Hail Mary */
            readonly title: string;
            /** @description **TV / anime only.** Total episode count. */
            readonly total_episodes?: number;
            /** @description YouTube video ID (just the ID — prepend `https://youtube.com/watch?v=`). */
            readonly trailer?: string;
            /**
             * @description Relative simkl.com path (prepend `https://simkl.com`). Note: this is RELATIVE on trending files, unlike calendar entries which return absolute URLs.
             * @example /movie/1306562/project-hail-mary
             */
            readonly url: string;
            /** @description Number of users who watched in the timeframe. */
            readonly watched?: number;
        };
        /** @description Authenticated user's profile and account settings. */
        readonly UserSettings: {
            readonly account?: {
                readonly id?: number;
                /** @example Europe/Madrid */
                readonly timezone?: string;
                readonly type?: components["schemas"]["AccountPlan"];
            };
            readonly user?: {
                /**
                 * @description Age in years, pre-formatted as a string like `"30 years"`. Empty string if the user has not set their birthday or has disabled age display. Pre-formatted by the server — clients should display verbatim rather than parsing.
                 * @example 30 years
                 */
                readonly age?: string;
                /** Format: uri */
                readonly avatar?: string;
                readonly bio?: string;
                readonly gender?: string;
                /** Format: date-time */
                readonly joined_at?: string;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly loc?: string | null;
                readonly name?: string;
            };
        };
        /** @description Aggregate watch statistics for a user. */
        readonly UserStats: {
            readonly anime?: Record<string, never>;
            readonly movies?: Record<string, never>;
            /** @description Total minutes watched across movies, TV, and anime. */
            readonly total_mins?: number;
            readonly tv?: Record<string, never>;
            readonly user?: {
                /**
                 * @description Age in years, pre-formatted as a string like `"30 years"`. Empty string if the user has not set their birthday or has disabled age display. Pre-formatted by the server — clients should display verbatim rather than parsing.
                 * @example 30 years
                 */
                readonly age?: string;
                /** Format: uri */
                readonly avatar?: string;
                readonly gender?: string;
                readonly id?: number;
                /** Format: date-time */
                readonly joined_at?: string;
                /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                readonly loc?: string | null;
                readonly name?: string;
                readonly type?: components["schemas"]["AccountPlan"];
            };
            readonly watched_last_week?: Record<string, never>;
        };
        /** @description An item to look up — pass any one or more external IDs (Simkl resolves to canonical record). For per-episode watched-status lookup, also pair `season` + `episode`. */
        readonly WatchedLookupItem: components["schemas"]["Ids"] & {
            /**
             * @description For episode-level lookup: which episode within the `season`. Pair with `season`. Result reflects whether the user has watched that specific episode.
             * @example 3
             */
            readonly episode?: number;
            /**
             * @description For episode-level lookup: which season. Pair with `episode`. Per-episode results are returned alongside the title-level `result` field.
             * @example 1
             */
            readonly season?: number;
            /**
             * @description Item type. Helps the lookup find the right title when the same external ID could match multiple types. Optional but recommended.
             * @example show
             * @enum {string}
             */
            readonly type?: "show" | "movie" | "anime";
        };
        /** @description Array of items to look up. Each item carries one or more external IDs. */
        readonly WatchedLookupRequest: readonly components["schemas"]["WatchedLookupItem"][];
        /** @description One result per input item, in input order. See the operation description for the full per-item shape and how the optional episode-breakdown fields are gated on the `extended` query parameter. */
        readonly WatchedLookupResponse: readonly ({
            /**
             * @description Present only with `extended=episodes` or `extended=counters`.
             * @example 177
             */
            readonly episodes_aired?: number;
            /**
             * @description Present only with `extended=episodes` or `extended=counters`.
             * @example 0
             */
            readonly episodes_to_be_aired?: number;
            /**
             * @description Present only with `extended=episodes` or `extended=counters` (shows/anime).
             * @example 177
             */
            readonly episodes_total?: number;
            /**
             * @description Present only with `extended=episodes` or `extended=counters`.
             * @example 177
             */
            readonly episodes_watched?: number;
            /**
             * Format: date-time
             * @description ISO-8601 timestamp of the most recent watch event for this item. **Type 4 null** — `null` if the item has never been watched. See [Null and missing values](/conventions/null-values).
             * @example 2026-05-15T00:35:15Z
             */
            readonly last_watched_at?: string | null;
            /**
             * @description Current watchlist status. **Type 4 null** — `null` when the item resolved to a Simkl record but isn't in any of the user's lists. See [Null and missing values](/conventions/null-values).
             * @example completed
             * @enum {string|null}
             */
            readonly list?: "watching" | "completed" | "plantowatch" | "hold" | "dropped" | null;
            /**
             * @description `true` if the user has watched (or is watching) the item, `false` if Simkl matched the IDs but the item isn't in the user's library, or the literal string `"not_found"` if Simkl couldn't resolve the IDs to any catalog entry.
             * @example true
             */
            readonly result?: boolean | "not_found";
            /** @description Per-season breakdown. Present only with `extended=episodes` or `extended=counters` (shows/anime). With `extended=counters` alone, the inner `episodes[]` array is omitted. */
            readonly seasons?: readonly {
                /** @description Per-episode array. Present with `extended=episodes`, omitted with `extended=counters` alone. */
                readonly episodes?: readonly {
                    /** @example true */
                    readonly aired?: boolean;
                    /**
                     * Format: date-time
                     * @description Per-episode last-watched timestamp. **Type 4 null** — `null` if the user has marked the title completed but Simkl has no specific per-episode timestamp. See [Null and missing values](/conventions/null-values).
                     * @example null
                     */
                    readonly last_watched_at?: string | null;
                    /** @example 1 */
                    readonly number?: number;
                    /** @example true */
                    readonly watched?: boolean;
                }[];
                /** @example 6 */
                readonly episodes_aired?: number;
                /** @example 0 */
                readonly episodes_to_be_aired?: number;
                /** @example 6 */
                readonly episodes_total?: number;
                /** @example 6 */
                readonly episodes_watched?: number;
                /** @example 1 */
                readonly number?: number;
            }[];
            /**
             * @description Canonical Simkl ID. Omitted when `result: "not_found"`.
             * @example 2090
             */
            readonly simkl?: number;
        } & {
            readonly [key: string]: unknown;
        })[];
        /**
         * @description User watchlist status. Movies skip `watching` and `hold` — see /conventions/list-statuses.
         * @enum {string}
         */
        readonly WatchlistStatus: "watching" | "plantowatch" | "hold" | "completed" | "dropped";
    };
    responses: {
        /** @description OK */
        readonly AllItemsListResponse: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                readonly "application/json": {
                    readonly anime?: readonly {
                        readonly added_to_watchlist_at: string;
                        readonly anime_type: string;
                        /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                        readonly last_watched: string | null;
                        readonly last_watched_at: string;
                        /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                        readonly next_to_watch: string | null;
                        readonly not_aired_episodes_count?: number;
                        readonly show: {
                            readonly ids?: {
                                readonly anidb?: string;
                                readonly imdb?: string;
                                readonly mal?: string;
                                readonly simkl?: number;
                            };
                            readonly poster?: string;
                            /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                            readonly runtime?: number | null;
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status: string;
                        readonly total_episodes_count?: number;
                        readonly user_rated_at: string;
                        /** @description Type 4 null — data not on file in that field's slot. See [Null and missing values](/conventions/null-values). */
                        readonly user_rating: number | null;
                        readonly watched_episodes_count?: number;
                    }[];
                    readonly movies?: readonly {
                        readonly added_to_watchlist_at: string;
                        readonly last_watched_at: string;
                        readonly movie: {
                            readonly ids?: {
                                readonly imdb?: string;
                                readonly simkl?: number;
                                readonly tmdb?: string;
                            };
                            readonly poster?: string;
                            readonly runtime?: number;
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status: string;
                        readonly user_rated_at: string;
                        readonly user_rating: unknown;
                    }[];
                    readonly shows?: readonly {
                        readonly added_to_watchlist_at?: string;
                        readonly last_watched?: unknown;
                        readonly last_watched_at?: unknown;
                        readonly next_to_watch?: string;
                        readonly not_aired_episodes_count?: number;
                        readonly show?: {
                            readonly ids?: {
                                readonly imdb?: string;
                                readonly offen?: string;
                                readonly simkl?: number;
                                readonly slug?: string;
                                readonly tmdb?: string;
                                readonly tvdb?: string;
                                readonly zap_2_it?: string;
                            };
                            readonly poster?: string;
                            readonly runtime?: number;
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly total_episodes_count?: number;
                        readonly user_rated_at?: string;
                        readonly user_rating?: unknown;
                        readonly watched_episodes_count?: number;
                    }[];
                } | {
                    readonly anime?: readonly {
                        readonly added_to_watchlist_at?: string;
                        readonly last_watched?: string;
                        readonly last_watched_at?: string;
                        readonly next_to_watch?: string;
                        readonly seasons?: readonly {
                            readonly episodes?: readonly {
                                readonly number: number;
                            }[];
                            readonly number?: number;
                        }[];
                        readonly show?: {
                            readonly ids?: {
                                readonly anidb?: string;
                                readonly imdb?: string;
                                readonly mal?: string;
                                readonly simkl?: number;
                            };
                            readonly runtime?: number;
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly user_rated_at?: string;
                        readonly user_rating?: number;
                    }[];
                } | {
                    readonly anime?: readonly {
                        readonly added_to_watchlist_at?: string;
                        readonly last_watched?: string;
                        readonly last_watched_at?: string;
                        readonly next_to_watch?: string;
                        readonly seasons?: readonly {
                            readonly episodes?: readonly {
                                readonly number: number;
                                readonly tvdb: {
                                    readonly episode?: number;
                                    readonly season?: number;
                                };
                            }[];
                            readonly number?: number;
                        }[];
                        readonly show?: {
                            readonly ids?: {
                                readonly anidb?: string;
                                readonly imdb?: string;
                                readonly mal?: string;
                                readonly simkl?: number;
                                readonly tvdb?: string;
                            };
                            readonly runtime?: number;
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly tvdb_seasons?: readonly number[];
                        readonly user_rated_at?: string;
                        readonly user_rating?: number;
                    }[];
                } | {
                    readonly anime?: readonly {
                        readonly added_to_watchlist_at?: string;
                        readonly last_watched?: string;
                        readonly last_watched_at?: string;
                        readonly memo?: {
                            readonly is_private?: boolean;
                            /** @description Memo note text. Max 140 characters (server-enforced). */
                            readonly text?: string;
                        };
                        readonly next_to_watch?: string;
                        readonly show?: {
                            readonly ids?: {
                                readonly anidb?: string;
                                readonly imdb?: string;
                                readonly mal?: string;
                                readonly simkl?: number;
                            };
                            readonly runtime?: number;
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly user_rated_at?: string;
                        readonly user_rating?: number;
                    }[];
                };
            };
        };
        /** @description Bad request — a required field is missing or has the wrong shape. */
        readonly BadRequest: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "empty_field",
                 *       "code": 400,
                 *       "message": "Missed \"to\" parameter"
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description Your `client_id` is missing, wrong, disabled, or has hit a request limit. Verify in your [developer settings](https://simkl.com/settings/developer/). */
        readonly ClientIdFailed: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "client_id_failed",
                 *       "code": 412,
                 *       "message": "Your client_id is wrong. Try another one"
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description The resource already exists or the operation is a duplicate. */
        readonly Conflict: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "conflict",
                 *       "code": 409
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description Refused. The request was understood but the caller is not permitted to perform it — for example, a feature gated to Simkl Pro / VIP, or an action the user has not consented to. */
        readonly Forbidden: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "code": 403
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description The requested item ID or URL does not exist. */
        readonly NotFound: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "id_err",
                 *       "code": 404
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description OK */
        readonly PlaybackListResponse: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example [
                 *       {
                 *         "id": 123,
                 *         "progress": 45.5,
                 *         "paused_at": "2024-01-15T10:30:00.000Z",
                 *         "type": "episode",
                 *         "episode": {
                 *           "season": 1,
                 *           "episode": 5,
                 *           "title": "Episode 5",
                 *           "tvdb_season": 1,
                 *           "tvdb_number": 5
                 *         },
                 *         "show": {
                 *           "title": "Breaking Bad",
                 *           "year": 2008,
                 *           "ids": {
                 *             "simkl": 12345,
                 *             "slug": "breaking-bad",
                 *             "tmdb": "1429",
                 *             "imdb": "tt0903747"
                 *           }
                 *         }
                 *       },
                 *       {
                 *         "id": 124,
                 *         "progress": 75,
                 *         "paused_at": "2024-01-15T11:15:00.000Z",
                 *         "type": "movie",
                 *         "movie": {
                 *           "title": "Inception",
                 *           "year": 2010,
                 *           "ids": {
                 *             "simkl": 67890,
                 *             "slug": "inception",
                 *             "tmdb": "27205",
                 *             "imdb": "tt1375666"
                 *           }
                 *         }
                 *       }
                 *     ]
                 */
                readonly "application/json": readonly components["schemas"]["PlaybackSession"][];
            };
        };
        /** @description Too many requests in too short a window. Back off and retry with exponential backoff — see [Rate limits](/resources/rate-limits) for the playbook. */
        readonly RateLimited: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "rate_limit",
                 *       "code": 429
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description Something is broken on Simkl's side. Retry after a short delay. If it persists, report on the [Simkl Discord](https://discord.gg/MJsWNE4). */
        readonly ServerError: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "internal",
                 *       "code": 500
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description Missing or invalid user access token. Provide a valid `Authorization: Bearer <access_token>` header. */
        readonly Unauthorized: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "user_token_failed",
                 *       "code": 401
                 *     }
                 */
                readonly "application/json": components["schemas"]["ErrorResponse"];
            };
        };
        /** @description OK */
        readonly UserRatingsListResponse: {
            headers: {
                readonly [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "shows": [
                 *         {
                 *           "last_watched_at": "2016-09-12T13:00:30.000Z",
                 *           "user_rated_at": "2021-06-23T13:19:05.000Z",
                 *           "user_rating": 5,
                 *           "status": "dropped",
                 *           "last_watched": null,
                 *           "next_to_watch": "S01E01",
                 *           "show": {
                 *             "title": "The Last Ship",
                 *             "year": 2014,
                 *             "ids": {
                 *               "simkl": 42040,
                 *               "imdb": "tt2402207",
                 *               "tvdb": "269533"
                 *             }
                 *           }
                 *         }
                 *       ],
                 *       "anime": [
                 *         {
                 *           "last_watched_at": "2014-11-06T22:05:52.000Z",
                 *           "user_rated_at": "2021-06-23T13:19:05.000Z",
                 *           "user_rating": 10,
                 *           "status": "completed",
                 *           "last_watched": "E148",
                 *           "next_to_watch": null,
                 *           "show": {
                 *             "title": "Hunter x Hunter",
                 *             "year": 2011,
                 *             "ids": {
                 *               "simkl": 40398,
                 *               "imdb": "tt2098220",
                 *               "mal": "11061",
                 *               "anidb": "8550"
                 *             }
                 *           }
                 *         }
                 *       ],
                 *       "movies": [
                 *         {
                 *           "last_watched_at": "2014-08-16T18:45:20.000Z",
                 *           "user_rated_at": "2021-06-23T13:19:05.000Z",
                 *           "user_rating": 6,
                 *           "status": "completed",
                 *           "movie": {
                 *             "title": "Maleficent",
                 *             "year": 2014,
                 *             "ids": {
                 *               "simkl": 195258,
                 *               "imdb": "tt1587310",
                 *               "tmdb": "102651"
                 *             }
                 *           }
                 *         }
                 *       ]
                 *     }
                 */
                readonly "application/json": {
                    readonly anime?: readonly {
                        readonly last_watched?: string;
                        readonly last_watched_at?: string;
                        readonly next_to_watch?: unknown;
                        readonly show?: {
                            readonly ids?: {
                                readonly anidb?: string;
                                readonly imdb?: string;
                                readonly mal?: string;
                                readonly simkl?: number;
                            };
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly user_rated_at?: string;
                        readonly user_rating?: number;
                    }[];
                    readonly movies?: readonly {
                        readonly last_watched_at?: string;
                        readonly movie?: {
                            readonly ids?: {
                                readonly imdb?: string;
                                readonly simkl?: number;
                                readonly tmdb?: string;
                            };
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly user_rated_at?: string;
                        readonly user_rating?: number;
                    }[];
                    readonly shows?: readonly {
                        readonly last_watched?: unknown;
                        readonly last_watched_at?: string;
                        readonly next_to_watch?: string;
                        readonly show?: {
                            readonly ids?: {
                                readonly imdb?: string;
                                readonly simkl?: number;
                                readonly tvdb?: string;
                            };
                            readonly title?: string;
                            readonly year?: number;
                        };
                        readonly status?: string;
                        readonly user_rated_at?: string;
                        readonly user_rating?: number;
                    }[];
                };
            };
        };
    };
    parameters: {
        /** @description When `movies`, restricts the `anime` results to anime-movie subtype only. */
        readonly AllItemsAnimeTypeQuery: "movies";
        /** @description When `yes`, includes TVDB IDs on each episode in episode-bearing responses. */
        readonly AllItemsEpisodeTvdbIdQuery: "yes";
        /**
         * @description `yes` adds per-episode `watched_at` timestamps to every loaded episode. **Requires `extended=full`** (or `extended=full_anime_seasons`) — it's a modifier on already-loaded episodes, so on its own it does nothing. To also cover `completed` / `dropped` items, combine with `include_all_episodes` (which itself also requires `extended=full`). Pair with `date_from` for continuous sync — significantly larger response.
         * @example yes
         */
        readonly AllItemsEpisodeWatchedAtQuery: "yes";
        /**
         * @description Controls response richness. Omit for the default (summary fields only — status, counters, `last_watched` / `next_to_watch` markers, no episode arrays).
         *
         *     - `simkl_ids_only` — smallest payload: just `ids.simkl` per item. Ideal for the deletion-reconciliation diff in continuous sync.
         *     - `ids_only` — same, plus external IDs (`imdb`, `tmdb`, `tvdb`, `mal`, …).
         *     - `full` — **required to get the per-episode `seasons[].episodes[]` arrays**; without it, `episode_watched_at` and `include_all_episodes` do nothing. Necessary but not always sufficient: on its own it loads episodes for `watching` / `hold` / `plantowatch` items only — `completed` and `dropped` additionally need `include_all_episodes`. The only extra *metadata* field it adds is `runtime`.
         *     - `full_anime_seasons` — like `full`, plus TVDB season/episode mapping on anime (`mapped_tvdb_seasons` at the show level, a `tvdb` block per episode).
         *
         *     **This endpoint does not return `overview`, `fanart`, `genres`, or `ratings` at any `extended` value** — it returns watch state plus a compact item stub (`title`, `poster`, `year`, `ids`, and `runtime` on `full`). For catalog metadata, call the detail endpoints ([`/movies/{id}`](/api-reference/simkl/get-movie), [`/tv/{id}`](/api-reference/simkl/get-tv-show), [`/anime/{id}`](/api-reference/simkl/get-anime)).
         *
         *     Large payload on `full` / `full_anime_seasons` — pair with `date_from` for continuous sync. The one expected full-library use is a one-time episode baseline on first sync (see the [Sync guide → Phase 1](/guides/sync#phase-1-initial-sync)).
         * @example full
         */
        readonly AllItemsExtendedQuery: "full" | "full_anime_seasons" | "simkl_ids_only" | "ids_only";
        /**
         * @description Three-value flag that controls per-episode loading on canonical entries. **Requires `extended=full`** — it has no effect on its own.
         *
         *     - `no` *(default)* — Episode lists are loaded only for items in `watching`, `plantowatch`, and `hold` statuses. Items in `completed` and `dropped` skip episode loading entirely (you get only `watched_episodes_count`).
         *     - `yes` — Load episode lists for **every** status. For completed entries with no per-episode data recorded, synthesizes virtual episode rows stamped with the item's last-watched time (the same timestamp is shared across all synthesized rows). Complete coverage, approximate dates.
         *     - `original` — Load episode lists for every status, but **skip** virtual-episode synthesis. Completed entries get only their real recorded rows with real dates — which can be **fewer** than `watched_episodes_count` for an item the user marked complete in a single action. Treat the count as authoritative for how many episodes are watched, and the rows for which ones and when.
         *
         *     Independent of `allow_rewatch=yes` — combine the two when you need both canonical episode lists AND rewatch session episode lists in one response. Pair with `date_from` for continuous sync since the response can be much larger when episodes load for completed-bucket items.
         * @example yes
         */
        readonly AllItemsIncludeAllEpisodesQuery: "yes" | "original" | "no";
        /**
         * @description `en` forces English titles. It's the only accepted value — any other value is ignored and titles fall back to the user's profile language.
         * @example en
         */
        readonly AllItemsLanguageQuery: "en";
        /**
         * @description `yes` includes the user's per-item `memo` object (`text` capped at 140 chars, plus `is_private`) in addition to all other data. Field name is singular `memo`; empty memos render as `{}`.
         * @example yes
         */
        readonly AllItemsMemosQuery: "yes";
        /** @description When `yes`, attaches a `next_to_watch_info` object to each watched item, indicating the next episode to watch. */
        readonly AllItemsNextWatchInfoQuery: "yes";
        /**
         * @description One of `watching`, `plantowatch`, `hold`, `completed`, `dropped`, or `all`. Movies accept only `plantowatch`, `completed`, `dropped`, and `all`; TV and anime accept all six. Pass `all` to skip filtering on status — `/sync/all-items/{type}/all` returns every status for that type.
         * @example completed
         */
        readonly AllItemsStatusQuery: components["schemas"]["WatchlistStatus"];
        /**
         * @description One of `shows`, `movies`, `anime`, or `all`. Pass `all` to skip filtering on type even when the runtime accepts the segment-less form, so for spec strictness this is `true`. To call without it in practice, just drop the segment from the URL.
         * @example anime
         */
        readonly AllItemsTypeQuery: "movies" | "shows" | "anime" | "all";
        /**
         * @description Opt into rewatch tracking. When `yes`, `POST /sync/history` records an additional rewatch session instead of being a no-op for already-watched items, and `GET /sync/all-items` returns one extra entry per saved rewatch session alongside the item's normal entry. Available to Simkl **Pro** and **VIP** users — non-Pro callers see no effect even with the flag set.
         *
         *     ⚠️ **Do not enable this flag until you've read the [Rewatches guide](/guides/rewatches) end-to-end and implemented the precautions.** Used carelessly (on retries, on every scrobble event, on importer re-runs, without pinning `rewatch_id` after the first write), it will pollute the user's history stats and rewatches panel with phantom sessions. The flag should be gated behind explicit user intent — a dedicated "Rewatch" button — never on background or automated flows. Also expose a per-user *Track rewatches* toggle in your app's settings (default off) — not every user wants the rewatch-session complexity.
         *
         *     Limits: up to **50 rewatches per item** (movie, show, or anime), and any two watch events on the **same item** (movie or episode) must be at least **2 days apart** — a new rewatch within 48 hours of the previous watch of that same item collapses into the same session (it's a rewatch, not a rewind 😄). Full walkthrough — session lifecycle (`active` / `completed` / `closed` with bidirectional transitions), episode-level tracking, reading sessions back from `GET /sync/all-items`, and ready-made code for simkl.com-style UI patterns — in the [Rewatches guide](/guides/rewatches).
         * @example yes
         */
        readonly AllowRewatchQuery: "yes" | "no";
        /**
         * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
         * @example my-app
         */
        readonly AppNameQuery: string;
        /**
         * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
         * @example 1.0
         */
        readonly AppVersionQuery: string;
        /**
         * @description Optional. Narrow by anime format. Unknown values are ignored.
         * @example tv
         */
        readonly BestAnimeTypeParam: "all" | "tv" | "movies" | "ovas" | "onas" | "music";
        /**
         * @description Which top-rated bucket to return. Unknown values fall back to `all`.
         * @example all
         */
        readonly BestFilterParam: "month" | "all" | "year" | "voted" | "watched";
        /**
         * @description Optional. Narrow by show type. Unknown values are ignored. Watch out: `type=documentary` can return a bare `null` body when no documentaries are in the top 60.
         * @example series
         */
        readonly BestTVTypeParam: "series" | "documentary" | "entertainment" | "animation";
        /** @description ISO country code. Required when `extended=theater` to know which release date applies. */
        readonly ClientCountryParam: string;
        /**
         * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
         * @example YOUR_CLIENT_ID
         */
        readonly ClientIdQuery: string;
        /**
         * @description ISO-8601 timestamp. Returns only items updated since this time. Use the value saved from `/sync/activities`.
         * @example 2024-05-01T12:00:00Z
         */
        readonly DateFromParam: string;
        /**
         * @description Set to `full` to receive the full metadata record (overview, genres, ratings, trailers, external IDs, etc.). When omitted you get a minimal title/year/IDs response. See [Extended info](/conventions/extended-info).
         * @example full
         */
        readonly ExtendedFullQuery: "full";
        /** @description Comma-separated list of extra fields to include in the response. See [Extended info](/conventions/extended-info). */
        readonly ExtendedParam: string;
        /** @description Items per page. Capped at 60. */
        readonly LimitGenresParam: number;
        /** @description Number of results per page. */
        readonly LimitParam: number;
        /** @description Page number for paginated endpoints (1-based). */
        readonly PageParam: number;
        /** @description Filter sessions from this date */
        readonly PlaybackDateFromQuery: string;
        /** @description Filter sessions until this date */
        readonly PlaybackDateToQuery: string;
        /** @description When `true`, hides items already watched after the pause was created. */
        readonly PlaybackHideWatchedQuery: "true" | "false";
        /** @description Slice your result to the first N items. Default: 10000 */
        readonly PlaybackLimitQuery: number;
        /**
         * @description `episodes` or `movies` to filter by item type. To get all paused playbacks of both kinds, call `GET /sync/playback`. Strictness; drop the segment from the URL to call without it.
         * @example movies
         */
        readonly PlaybackTypeQuery: "movies" | "episodes";
        /**
         * @description Optional. Narrow by anime format. Unknown values are ignored.
         * @example all
         */
        readonly PremieresAnimeTypeParam: "all" | "tv" | "movies" | "ovas" | "onas" | "music";
        /**
         * @description Items per page. Maximum 60 — higher values are reduced to 60.
         * @example 60
         */
        readonly PremieresLimitParam: number;
        /**
         * @description Page number (1-based). Maximum 20.
         * @example 1
         */
        readonly PremieresPageParam: number;
        /**
         * @description `new` for recent releases (sorted newest first), `soon` for upcoming titles (sorted soonest first). Anything other than `new` behaves like `soon`.
         * @example new
         */
        readonly PremieresParam: "new" | "soon";
        /**
         * @description Optional. Narrow by show type. Unknown values are ignored — you get the full list.
         * @example series
         */
        readonly PremieresTVTypeParam: "series" | "documentary";
        /** @description Library type. */
        readonly SyncTypePathParam: "shows" | "movies" | "anime";
        /**
         * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
         * @example my-app/1.0
         */
        readonly UserAgentHeader: string;
        /**
         * @description Which rating bucket(s) to return. Accepted forms:
         *
         *     - A single value `1`–`10` (e.g. `9`).
         *     - A comma-separated list (e.g. `8,9,10`).
         *     - To get **every rated item** of this type, pass the full list: `1,2,3,4,5,6,7,8,9,10`. This is the only way to scope the response to actually-rated items — omitting the segment or passing a non-digit value (like `all`) returns the user's entire library for that type, including unrated rows with `user_rating: null`.
         *
         *     Values outside `1`–`10` are accepted by the URL parser but never match a real rating, so you'll just get an empty response.
         * @example 8,9,10
         */
        readonly UserRatingsRatingQuery: string;
        /**
         * @description Which media type to return ratings for. Unrecognized values are silently ignored (no `400`) and you'll get cross-type results back — see the description's "Silent fallbacks" table.
         * @example anime
         */
        readonly UserRatingsTypeQuery: "movies" | "shows" | "anime";
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    readonly "get-anime-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description **Simkl ID** for the item. Simkl IDs are stable, unambiguous, and the response is Cloudflare-cached by Simkl ID, so repeat lookups are very fast.
                 *
                 *     **If you only have an external ID** (IMDb, TMDB, TVDB, MAL, AniDB, etc.), resolve it to a Simkl ID first via [`GET /redirect`](/api-reference/redirect) — it returns the Simkl ID in the `Location` header without a JSON payload, and the follow-up detail call is Cloudflare-cached.
                 * @example 831411
                 */
                readonly id: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["AnimeDetail"] | readonly unknown[];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-anime-airing-date": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description only data within this date
                 * @example 22-08-2026
                 */
                readonly date?: string;
                /**
                 * @description sort the results by the specified option
                 * @example time
                 */
                readonly sort?: "time" | "rank" | "popularity";
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "title": "Ascendance of a Bookworm: Adopted Daughter of an Archduke",
                     *         "year": 2026,
                     *         "date": "2026-05-16T05:30:00-04:00",
                     *         "poster": "19/19402710cc7c44dab3",
                     *         "rank": 747,
                     *         "url": "/anime/2316218/honzuki-no-gekokujou-shisho-ni-naru-tame-ni-wa-shudan-o-erande-iraremasen---ryoushu-no-youjo",
                     *         "ids": {
                     *           "simkl_id": 2316218,
                     *           "slug": "honzuki-no-gekokujou-shisho-ni-naru-tame-ni-wa-shudan-o-erande-iraremasen---ryoushu-no-youjo"
                     *         },
                     *         "episode": {
                     *           "episode": 6,
                     *           "url": "/anime/2316218/honzuki-no-gekokujou-shisho-ni-naru-tame-ni-wa-shudan-o-erande-iraremasen---ryoushu-no-youjo/episode-6/"
                     *         },
                     *         "anime_type": "tv"
                     *       }
                     *     ]
                     */
                    readonly "application/json": readonly {
                        /**
                         * @description Anime catalog type. Always lowercase.
                         * @enum {string}
                         */
                        readonly anime_type: "tv" | "ona" | "ova" | "movie" | "special" | "music";
                        /**
                         * Format: date-time
                         * @description Episode air time as ISO-8601 with `-05:00` offset (Simkl's server timezone). Type 4 null — catalog has no `Airs_Time` for this episode. See [Null and missing values](/conventions/null-values).
                         */
                        readonly date: string | null;
                        /** @description AniDB-sequential numbering — `season` is NEVER present on anime (Type 2 omission). */
                        readonly episode: {
                            /** @description Episode number (AniDB sequential). */
                            readonly episode: number;
                            readonly url: string;
                        };
                        readonly ids: {
                            readonly simkl_id: number;
                            readonly slug: string;
                        };
                        /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. */
                        readonly poster: string;
                        /** @description Simkl popularity rank. Type 4 null when not yet ranked or sentinel value (>= 999999). See [Null and missing values](/conventions/null-values). */
                        readonly rank: number | null;
                        readonly title: string;
                        /** @description Relative simkl.com URL. */
                        readonly url: string;
                        /** @description Year extracted from the episode's `Airs_Time`. Type 4 null when no air time on file. See [Null and missing values](/conventions/null-values). */
                        readonly year: number | null;
                    }[];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-best-anime": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Optional. Narrow by anime format. Unknown values are ignored.
                 * @example tv
                 */
                readonly type?: components["parameters"]["BestAnimeTypeParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Which top-rated bucket to return. Unknown values fall back to `all`.
                 * @example all
                 */
                readonly filter: components["parameters"]["BestFilterParam"];
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK — array of items, or bare `null` when a `?type=` filter zeroes the result set. */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["BestResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-anime-episodes-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description **Simkl ID of the anime** — the parent anime's Simkl ID (not an individual episode ID). The endpoint returns the full episode list for that anime. Use a Simkl ID directly when you have one — the response is Cloudflare-cached.
                 *
                 *     **If you only have an external ID** (MAL, AniDB, AniList, Kitsu, etc.), resolve it to a Simkl ID first via [`GET /redirect`](/api-reference/redirect).
                 */
                readonly id: number;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Array of anime episode entries. Regular episodes are numbered sequentially (AniDB style — no `season` field); specials and movies in the listing carry `type: "special"`. When a TVDB mapping exists, a `tvdb` object pins down the corresponding TVDB season/episode for cross-referencing. Empty array `[]` for an unknown anime ID (Type 3 null). */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["AnimeEpisodeDetail"][];
                };
            };
            /** @description Empty path segment — the path was hit as `/tv/episodes/` or `/anime/episodes/` (no `id`). Provide a Simkl ID for the parent show or anime in the path. See [Standard media objects -> Supported ID keys](/conventions/standard-media-objects#supported-id-keys). */
            readonly 400: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ErrorEnvelope"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-anime-genres": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description Items per page. Capped at 60. */
                readonly limit?: components["parameters"]["LimitGenresParam"];
                /** @description Page number for paginated endpoints (1-based). */
                readonly page?: components["parameters"]["PageParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Anime genre slug, or `all`. See description for the full set.
                 * @example action
                 */
                readonly genre: string;
                /**
                 * @description Network slug (`tv-tokyo`, `crunchyroll`, …) or `all`.
                 * @example all
                 */
                readonly network: string;
                /** @example popular-this-month */
                readonly sort: "popular-this-week" | "popular-this-month" | "popular-all-time" | "rank" | "release-date" | "voted" | "watched";
                /** @example tv */
                readonly type: "all" | "tv" | "movies" | "ovas" | "onas" | "specials" | "music";
                /**
                 * @description `all`, single year, or decade.
                 * @example 2010s
                 */
                readonly year: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    /** @description Total number of items across all pages. */
                    readonly "X-Pagination-Item-Count"?: string;
                    /** @description Items per page (after clamp; max 60). */
                    readonly "X-Pagination-Limit"?: string;
                    /** @description Current page (after clamp). */
                    readonly "X-Pagination-Page"?: string;
                    /** @description Total number of pages. */
                    readonly "X-Pagination-Page-Count"?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["GenresResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-anime-premieres": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Items per page. Maximum 60 — higher values are reduced to 60.
                 * @example 60
                 */
                readonly limit?: components["parameters"]["PremieresLimitParam"];
                /**
                 * @description Page number (1-based). Maximum 20.
                 * @example 1
                 */
                readonly page?: components["parameters"]["PremieresPageParam"];
                /**
                 * @description Optional. Narrow by anime format. Unknown values are ignored.
                 * @example all
                 */
                readonly type?: components["parameters"]["PremieresAnimeTypeParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description `new` for recent releases (sorted newest first), `soon` for upcoming titles (sorted soonest first). Anything other than `new` behaves like `soon`.
                 * @example new
                 */
                readonly param: components["parameters"]["PremieresParam"];
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK — array of items. Shape depends on `{param}` (see `oneOf` branches). */
            readonly 200: {
                headers: {
                    /** @description Total number of items across all pages. */
                    readonly "X-Pagination-Item-Count"?: string;
                    /** @description Items per page (after clamp; max 60). */
                    readonly "X-Pagination-Limit"?: string;
                    /** @description Current page (after clamp). */
                    readonly "X-Pagination-Page"?: string;
                    /** @description Total number of pages. */
                    readonly "X-Pagination-Page-Count"?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["PremieresResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-calendar-rolling": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description `tv` = TV episode airings. `anime` = anime episode airings. `movie_release` = upcoming movie releases.
                 * @example tv
                 */
                readonly type: "tv" | "anime" | "movie_release";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Array of calendar entries. */
            readonly 200: {
                headers: {
                    /** @description Cloudflare edge cache TTL. `max-age=18000` (5 hours) for calendar files; `max-age=3600` (1 hour) for trending + DVD files. */
                    readonly "Cache-Control"?: string;
                    /** @description Cloudflare cache decision. `HIT` = served from edge cache. `MISS` = forwarded to origin, fresh fetch. `EXPIRED` = stale-but-served while edge refreshes in background. Devs can ignore this header in most cases — it's informational. */
                    readonly "cf-cache-status"?: "HIT" | "MISS" | "EXPIRED" | "DYNAMIC" | "BYPASS";
                    /** @description Entity tag. Often weak (`W/"..."`). Use with `If-None-Match` for `304 Not Modified` revalidation. */
                    readonly ETag?: string;
                    /** @description Absolute expiry timestamp computed from `Cache-Control`. Use either header — both reflect the same TTL. */
                    readonly Expires?: string;
                    /** @description Timestamp the file was last regenerated by the build pipeline. */
                    readonly "Last-Modified"?: string;
                    /** @description Always `Accept-Encoding` — content-encoding (gzip/br) varies the cache key. */
                    readonly Vary?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["CalendarItem"][];
                };
            };
            /** @description File not found. Returned for invalid `file` / `type` / `year` / `month` path values that don't match a generated file. Body is plain-text HTML from the edge proxy (`openresty`) — NOT JSON. Treat any non-2xx as no-data. */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example <html>
                     *     <head><title>404 Not Found</title></head>
                     *     <body>
                     *     <center><h1>404 Not Found</h1></center>
                     *     <hr><center>openresty</center>
                     *     </body>
                     *     </html>
                     */
                    readonly "text/html": string;
                };
            };
        };
    };
    readonly "get-calendar-monthly": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Month number, 1-12. Single digit accepted (the path-template uses an integer, no zero-padding).
                 * @example 1
                 */
                readonly month: number;
                /**
                 * @description `tv` / `anime` / `movie_release` — same semantics as the rolling-window file.
                 * @example tv
                 */
                readonly type: "tv" | "anime" | "movie_release";
                /**
                 * @description Four-digit year.
                 * @example 2024
                 */
                readonly year: number;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Array of calendar entries for the requested month. */
            readonly 200: {
                headers: {
                    /** @description Cloudflare edge cache TTL. `max-age=18000` (5 hours) for calendar files; `max-age=3600` (1 hour) for trending + DVD files. */
                    readonly "Cache-Control"?: string;
                    /** @description Cloudflare cache decision. `HIT` = served from edge cache. `MISS` = forwarded to origin, fresh fetch. `EXPIRED` = stale-but-served while edge refreshes in background. Devs can ignore this header in most cases — it's informational. */
                    readonly "cf-cache-status"?: "HIT" | "MISS" | "EXPIRED" | "DYNAMIC" | "BYPASS";
                    /** @description Entity tag. Often weak (`W/"..."`). Use with `If-None-Match` for `304 Not Modified` revalidation. */
                    readonly ETag?: string;
                    /** @description Absolute expiry timestamp computed from `Cache-Control`. Use either header — both reflect the same TTL. */
                    readonly Expires?: string;
                    /** @description Timestamp the file was last regenerated by the build pipeline. */
                    readonly "Last-Modified"?: string;
                    /** @description Always `Accept-Encoding` — content-encoding (gzip/br) varies the cache key. */
                    readonly Vary?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["CalendarItem"][];
                };
            };
            /** @description File not found. Returned for invalid `file` / `type` / `year` / `month` path values that don't match a generated file. Body is plain-text HTML from the edge proxy (`openresty`) — NOT JSON. Treat any non-2xx as no-data. */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example <html>
                     *     <head><title>404 Not Found</title></head>
                     *     <body>
                     *     <center><h1>404 Not Found</h1></center>
                     *     <hr><center>openresty</center>
                     *     </body>
                     *     </html>
                     */
                    readonly "text/html": string;
                };
            };
        };
    };
    readonly "get-changes": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description ISO date (`YYYY-MM-DD`). Items modified at or after this timestamp are returned. **Server caps at 14 days ago** — older values silently snap to the cap. Invalid values (e.g. `BOGUS`) silently fall back to the default. Future dates return `{}`. Defaults to 14 days ago when omitted.
                 * @example 2026-05-11
                 */
                readonly date_from?: string;
                /**
                 * @description CSV of types to include. Any combination of `anime`, `shows`, `movies`. Unknown values silently bucket as anime — keep the values in the listed set.
                 * @example shows,movies
                 */
                readonly type?: string;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ChangesResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-trending-dvd": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /** @example releases_100 */
                readonly file: "releases_100" | "releases_500";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Array of trending movie entries focused on recent DVD/Blu-ray releases. */
            readonly 200: {
                headers: {
                    /** @description Cloudflare edge cache TTL. `max-age=18000` (5 hours) for calendar files; `max-age=3600` (1 hour) for trending + DVD files. */
                    readonly "Cache-Control"?: string;
                    /** @description Cloudflare cache decision. `HIT` = served from edge cache. `MISS` = forwarded to origin, fresh fetch. `EXPIRED` = stale-but-served while edge refreshes in background. Devs can ignore this header in most cases — it's informational. */
                    readonly "cf-cache-status"?: "HIT" | "MISS" | "EXPIRED" | "DYNAMIC" | "BYPASS";
                    /** @description Entity tag. Often weak (`W/"..."`). Use with `If-None-Match` for `304 Not Modified` revalidation. */
                    readonly ETag?: string;
                    /** @description Absolute expiry timestamp computed from `Cache-Control`. Use either header — both reflect the same TTL. */
                    readonly Expires?: string;
                    /** @description Timestamp the file was last regenerated by the build pipeline. */
                    readonly "Last-Modified"?: string;
                    /** @description Always `Accept-Encoding` — content-encoding (gzip/br) varies the cache key. */
                    readonly Vary?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["TrendingItem"][];
                };
            };
            /** @description File not found. Returned for invalid `file` / `type` / `year` / `month` path values that don't match a generated file. Body is plain-text HTML from the edge proxy (`openresty`) — NOT JSON. Treat any non-2xx as no-data. */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example <html>
                     *     <head><title>404 Not Found</title></head>
                     *     <body>
                     *     <center><h1>404 Not Found</h1></center>
                     *     <hr><center>openresty</center>
                     *     </body>
                     *     </html>
                     */
                    readonly "text/html": string;
                };
            };
        };
    };
    readonly "get-trending-combined": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Timeframe and size: `today_*` (last 24h, refreshes hourly), `week_*` (last 7 days, daily), `month_*` (last 30 days, daily). `_100` = top 100 items per category; `_500` = top 500.
                 * @example today_100
                 */
                readonly file: "today_100" | "today_500" | "week_100" | "week_500" | "month_100" | "month_500";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Object with `movies`, `tv`, and `anime` arrays. */
            readonly 200: {
                headers: {
                    /** @description Cloudflare edge cache TTL. `max-age=18000` (5 hours) for calendar files; `max-age=3600` (1 hour) for trending + DVD files. */
                    readonly "Cache-Control"?: string;
                    /** @description Cloudflare cache decision. `HIT` = served from edge cache. `MISS` = forwarded to origin, fresh fetch. `EXPIRED` = stale-but-served while edge refreshes in background. Devs can ignore this header in most cases — it's informational. */
                    readonly "cf-cache-status"?: "HIT" | "MISS" | "EXPIRED" | "DYNAMIC" | "BYPASS";
                    /** @description Entity tag. Often weak (`W/"..."`). Use with `If-None-Match` for `304 Not Modified` revalidation. */
                    readonly ETag?: string;
                    /** @description Absolute expiry timestamp computed from `Cache-Control`. Use either header — both reflect the same TTL. */
                    readonly Expires?: string;
                    /** @description Timestamp the file was last regenerated by the build pipeline. */
                    readonly "Last-Modified"?: string;
                    /** @description Always `Accept-Encoding` — content-encoding (gzip/br) varies the cache key. */
                    readonly Vary?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["TrendingCombinedResponse"];
                };
            };
            /** @description File not found. Returned for invalid `file` / `type` / `year` / `month` path values that don't match a generated file. Body is plain-text HTML from the edge proxy (`openresty`) — NOT JSON. Treat any non-2xx as no-data. */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example <html>
                     *     <head><title>404 Not Found</title></head>
                     *     <body>
                     *     <center><h1>404 Not Found</h1></center>
                     *     <hr><center>openresty</center>
                     *     </body>
                     *     </html>
                     */
                    readonly "text/html": string;
                };
            };
        };
    };
    readonly "get-trending-by-type": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Timeframe and size — same matrix as the combined file.
                 * @example today_100
                 */
                readonly file: "today_100" | "today_500" | "week_100" | "week_500" | "month_100" | "month_500";
                /** @example movies */
                readonly type: "movies" | "tv" | "anime";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Flat array of trending entries for the requested category. */
            readonly 200: {
                headers: {
                    /** @description Cloudflare edge cache TTL. `max-age=18000` (5 hours) for calendar files; `max-age=3600` (1 hour) for trending + DVD files. */
                    readonly "Cache-Control"?: string;
                    /** @description Cloudflare cache decision. `HIT` = served from edge cache. `MISS` = forwarded to origin, fresh fetch. `EXPIRED` = stale-but-served while edge refreshes in background. Devs can ignore this header in most cases — it's informational. */
                    readonly "cf-cache-status"?: "HIT" | "MISS" | "EXPIRED" | "DYNAMIC" | "BYPASS";
                    /** @description Entity tag. Often weak (`W/"..."`). Use with `If-None-Match` for `304 Not Modified` revalidation. */
                    readonly ETag?: string;
                    /** @description Absolute expiry timestamp computed from `Cache-Control`. Use either header — both reflect the same TTL. */
                    readonly Expires?: string;
                    /** @description Timestamp the file was last regenerated by the build pipeline. */
                    readonly "Last-Modified"?: string;
                    /** @description Always `Accept-Encoding` — content-encoding (gzip/br) varies the cache key. */
                    readonly Vary?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["TrendingItem"][];
                };
            };
            /** @description File not found. Returned for invalid `file` / `type` / `year` / `month` path values that don't match a generated file. Body is plain-text HTML from the edge proxy (`openresty`) — NOT JSON. Treat any non-2xx as no-data. */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example <html>
                     *     <head><title>404 Not Found</title></head>
                     *     <body>
                     *     <center><h1>404 Not Found</h1></center>
                     *     <hr><center>openresty</center>
                     *     </body>
                     *     </html>
                     */
                    readonly "text/html": string;
                };
            };
        };
    };
    readonly "get-movies-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description **Simkl ID** for the item. Simkl IDs are stable, unambiguous, and the response is Cloudflare-cached by Simkl ID, so repeat lookups are very fast.
                 *
                 *     **If you only have an external ID** (IMDb, TMDB, TVDB, MAL, AniDB, etc.), resolve it to a Simkl ID first via [`GET /redirect`](/api-reference/redirect) — it returns the Simkl ID in the `Location` header without a JSON payload, and the follow-up detail call is Cloudflare-cached.
                 * @example 472214
                 */
                readonly id: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["MovieDetail"] | readonly unknown[];
                };
            };
            readonly 404: components["responses"]["NotFound"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-movies-genres": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description Items per page. Capped at 60. */
                readonly limit?: components["parameters"]["LimitGenresParam"];
                /** @description Page number for paginated endpoints (1-based). */
                readonly page?: components["parameters"]["PageParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description ISO 3166-1 alpha-2 country code (e.g. `us`, `gb`, `jp`) or `all`.
                 * @example us
                 */
                readonly country: string;
                /**
                 * @description Movie genre slug, or `all`. See description for the full set.
                 * @example action
                 */
                readonly genre: string;
                /** @example popular-this-month */
                readonly sort: "popular-this-week" | "popular-this-month" | "popular-all-time" | "rank" | "release-date" | "voted" | "watched";
                /**
                 * @description Reserved — always pass the literal value `movies`.
                 * @example movies
                 */
                readonly type: "movies";
                /**
                 * @description `all`, single year (`2019`), or decade (`2010s`, `2000s`). Bogus values silently fall back to `all`.
                 * @example 2010s
                 */
                readonly year: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    /** @description Total number of items across all pages. */
                    readonly "X-Pagination-Item-Count"?: string;
                    /** @description Items per page (after clamp; max 60). */
                    readonly "X-Pagination-Limit"?: string;
                    /** @description Current page (after clamp). */
                    readonly "X-Pagination-Page"?: string;
                    /** @description Total number of pages. */
                    readonly "X-Pagination-Page-Count"?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["GenresResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-oauth-authorize": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description PKCE code challenge — base64url-encoded SHA-256 hash of the code verifier. Required for the PKCE flow (mobile/desktop/SPA clients without `client_secret`). Pair with the matching `code_verifier` when exchanging at [`POST /oauth/token`](/api-reference/simkl/exchange-token).
                 * @example E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
                 */
                readonly code_challenge?: string;
                /**
                 * @description Hash method used to derive `code_challenge`. `S256` (SHA-256, default) is recommended; `plain` is accepted for legacy clients but discouraged.
                 * @example S256
                 */
                readonly code_challenge_method?: "S256" | "plain";
                /**
                 * @description Where Simkl sends the user back after they approve consent. Must match a URI pre-registered in your [app settings](https://simkl.com/settings/developer/) **byte-for-byte** (scheme, host, port, path, trailing slash, casing — all of it). Required for confidential-client flows. Optional when using PKCE *and* your app has no registered redirect URI — in that case the consent page completes the flow on simkl.com directly.
                 * @example http://yourdomain.com/oauth.html
                 */
                readonly redirect_uri?: string;
                /**
                 * @description must be "code"
                 * @example code
                 */
                readonly response_type: string;
                /**
                 * @description Random string you generate; Simkl echoes it back unchanged on the redirect to your `redirect_uri`. Use this for CSRF protection — verify on the redirect that the value matches what you originally sent. Strongly recommended for browser-based clients.
                 * @example state
                 */
                readonly state?: string;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description User approved. Browser is redirected to `redirect_uri?code=…&state=…`. Exchange the `code` immediately via [`POST /oauth/token`](/api-reference/simkl/exchange-token). */
            readonly 302: {
                headers: {
                    /** @description Your registered `redirect_uri` with `code` and (if you sent it) `state` appended. */
                    readonly Location?: string;
                    readonly [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    readonly "get-oauth-pin": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description URL the simkl.com/pin page sends the user to **after they approve** the connection. Must match a URL pre-registered in your [app settings](https://simkl.com/settings/developer/). Optional — most PIN-flow clients (TVs, consoles, CLIs) don't need this since the user authorizes on a separate device and the app polls for the result.
                 * @example http://yourdomain.com/welcome
                 */
                readonly redirect?: string;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "result": "OK",
                     *       "device_code": "DEVICE_CODE",
                     *       "user_code": "5G6JAH",
                     *       "verification_uri": "https://simkl.com/pin",
                     *       "verification_url": "https://simkl.com/pin",
                     *       "expires_in": 900,
                     *       "interval": 5
                     *     }
                     */
                    readonly "application/json": components["schemas"]["PinCodeResponse"];
                };
            };
            readonly 403: components["responses"]["Forbidden"];
        };
    };
    readonly "get-oauth-pin-user-code": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /** @description Get this from previous step */
                readonly user_code: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description PIN poll result. The body shape depends on whether the user has entered the code yet. */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["PinPollComplete"] | components["schemas"]["PinPollPending"];
                };
            };
        };
    };
    readonly "post-oauth-token": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                /**
                 * @example {
                 *       "code": "d7be48f1559a6d794w1925237c626326c7dddfsa559a6d794w1925137c626313",
                 *       "client_id": "c7be48f1559a6d794w1925237c626326c7bsdfsa559a6d794w1925137c626352",
                 *       "client_secret": "a9be48f1529a2d794w1925237c626326c7dddfsa559a6d794w1925137c626321",
                 *       "redirect_uri": "https://yourdomain.com/oauth.html",
                 *       "grant_type": "authorization_code"
                 *     }
                 */
                readonly "application/json": components["schemas"]["OAuthTokenRequest"];
            };
        };
        readonly responses: {
            /** @description Valid `code` will generate you the `access_token` */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "access_token": "YOUR_ACCESS_TOKEN",
                     *       "token_type": "bearer",
                     *       "scope": "public"
                     *     }
                     */
                    readonly "application/json": components["schemas"]["OAuthTokenResponse"];
                };
            };
            /** @description Invalid code will give you a 401 error */
            readonly 401: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "grant_error",
                     *       "message": "Bad code provided."
                     *     }
                     */
                    readonly "application/json": {
                        readonly error?: string;
                    };
                };
            };
            readonly 403: components["responses"]["Forbidden"];
        };
    };
    readonly "get-ratings-type": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description - A comma-separated list of additional fields to include in the response.
                 *      - `simkl` – returns the Simkl rating and votes.
                 *      - `ext` – includes external ratings such as IMDB or MAL if available.
                 *      - `rank` – returns the rank within the Simkl service for that media type (movie, tv, anime).
                 *      - `release_status` – includes the release status of the item.
                 *      - `year` – includes the year of release.
                 *      - Example: `fields=rank,droprate,simkl,ext,year`
                 */
                readonly fields?: "simkl" | "ext" | "rank" | "release_status" | "year" | "link";
                readonly user_watchlist: "all" | "watching" | "plantowatch" | "completed" | "dropped" | "hold";
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /** @description Media-type slice. Use `all` to fetch every type in one response — this is the canonical "I don't care which type" form. The path segment is required because OpenAPI 3.1 does not permit optional path parameters. */
                readonly type: "movies" | "tv" | "anime" | "all";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "id": 268470,
                     *         "type": "movie",
                     *         "link": "https://simkl.com/movies/268470/tinker-bell-and-the-pirate-fairy",
                     *         "release_status": "released",
                     *         "release_year": 2014,
                     *         "rank": 10628,
                     *         "simkl": {
                     *           "rating": 7.1,
                     *           "votes": 151,
                     *           "droprate": "1%"
                     *         },
                     *         "imdb": {
                     *           "rating": 6.6,
                     *           "votes": 15119
                     *         }
                     *       },
                     *       {
                     *         "id": 2331788,
                     *         "type": "anime",
                     *         "link": "https://simkl.com/anime/2331788/kamonohashi-ron-no-kindan-suiri-2nd-season",
                     *         "release_status": "ongoing",
                     *         "release_year": 2024,
                     *         "rank": 1561,
                     *         "simkl": {
                     *           "rating": 7,
                     *           "votes": 19,
                     *           "droprate": "3.9%"
                     *         },
                     *         "mal": {
                     *           "rating": 7.6,
                     *           "votes": 4132,
                     *           "rank": 1693
                     *         }
                     *       }
                     *     ]
                     */
                    readonly "application/json": readonly {
                        readonly id: number;
                        readonly imdb?: components["schemas"]["ExternalRating"];
                        readonly link: string;
                        readonly mal?: components["schemas"]["RankedExternalRating"];
                        readonly rank: number;
                        readonly release_status: string;
                        readonly release_year: number;
                        readonly simkl: {
                            readonly droprate?: string;
                            readonly rating?: number;
                            readonly votes?: number;
                        };
                        readonly type: string;
                    }[];
                };
            };
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly redirect: {
        readonly parameters: {
            readonly query: {
                /**
                 * @description AniDB ID. All other parameters can be empty if this one specified.
                 * @example 10846
                 */
                readonly anidb?: number;
                /**
                 * @description AniList ID
                 * @example 21
                 */
                readonly anilist?: number;
                /**
                 * @description Anime-Planet ID
                 * @example one-piece
                 */
                readonly animeplanet?: string;
                /**
                 * @description aniSearch ID
                 * @example 2227
                 */
                readonly anisearch?: number;
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Crunchyroll ID. You can pass episode ID or url ID(sword-art-online)
                 * @example 656641
                 */
                readonly crunchyroll?: number;
                /** @description Episode title used to compose tweet text when `to=twitter`. Ignored for other `to=` values. */
                readonly ep_title?: string;
                /**
                 * @description if set, movies will be ignored.
                 * @example 4
                 */
                readonly episode?: number;
                /**
                 * @description hulu_id. All other parameters can be empty if this one specified.
                 * @example 752375
                 */
                readonly hulu?: number;
                /**
                 * @description can be IMDB ID or full IMDB URL. All other parameters can be empty if this one specified.
                 * @example tt1520211
                 */
                readonly imdb?: "tt1520211" | "http://www.imdb.com/title/tt1520211/";
                /**
                 * @description Kitsu ID
                 * @example 12
                 */
                readonly kitsu?: number;
                /**
                 * @description LiveChart ID
                 * @example 321
                 */
                readonly livechart?: number;
                /**
                 * @description MyAnimeList `id`.
                 * @example 4246
                 */
                readonly mal?: number;
                /**
                 * @description Netflix `movieid`, this parameter is in beta and may not work.
                 * @example 70210890
                 */
                readonly netflix?: number;
                /**
                 * @description if set, movies will be ignored. Anime do not have seasons.
                 * @example 1
                 */
                readonly season?: number;
                /**
                 * @description TV show, anime, or movie title.
                 * @example The Walking Dead
                 */
                readonly title?: string;
                /**
                 * @description The Movie Database (TMDb) ID. To search TV Shows specify `type` parameter. All other parameters can be empty if this one specified.
                 * @example 76757
                 */
                readonly tmdb?: number;
                /** @description Action mode. Determines the redirect target. Case-sensitive; must be lowercase. Allowed values: `simkl` (search fallback), `trailer`, `twitter`, `watched`. */
                readonly to: "simkl" | "trailer" | "twitter" | "watched";
                /**
                 * @description TVDB ID. All other parameters can be empty if this one specified.
                 * @example 153021, the-walking-dead
                 */
                readonly tvdb?: number;
                /**
                 * @description Required for tmdb, if is searching for a TV Show
                 * @example show
                 */
                readonly type?: "show" | "tv" | "movie" | "anime";
                /**
                 * @description release year.
                 * @example 2010
                 */
                readonly year?: number;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Permanent redirect to the resolved URL (the primary success path). */
            readonly 301: {
                headers: {
                    /** @description Always `no-store` — the redirect resolves dynamically per-request and must not be cached by browsers or CDNs. */
                    readonly "Cache-Control"?: string;
                    /** @description Target URL chosen by the server based on the `to` mode and inputs. Browsers (and most HTTP clients) follow this automatically. */
                    readonly Location?: string;
                    readonly [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description User will be redirected to the episode page plus ?mark=watched&client_id=***.
             *
             *     In this example user will be redirected to [Simkl: The Walking Dead S01E4](https://simkl.com/tv/2090/the-walking-dead/season-1/episode-4/?mark=watched&client_id=***)
             */
            readonly 302: {
                headers: {
                    /** @description Always `no-store` — the redirect resolves dynamically per-request and must not be cached by browsers or CDNs. */
                    readonly "Cache-Control"?: string;
                    /** @description Target URL chosen by the server based on the `to` mode and inputs. Browsers (and most HTTP clients) follow this automatically. */
                    readonly Location?: string;
                    readonly [name: string]: unknown;
                };
                content?: never;
            };
            readonly 412: components["responses"]["ClientIdFailed"];
        };
    };
    readonly "post-scrobble-checkin": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["ScrobbleBody"];
            };
        };
        readonly responses: {
            /** @description Created */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ScrobbleResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 404: components["responses"]["NotFound"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-scrobble-pause": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["ScrobbleBody"];
            };
        };
        readonly responses: {
            /** @description Created */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ScrobbleResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 404: components["responses"]["NotFound"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-scrobble-start": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["ScrobbleBody"];
            };
        };
        readonly responses: {
            /** @description Created */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ScrobbleResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 404: components["responses"]["NotFound"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-scrobble-stop": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["ScrobbleBody"];
            };
        };
        readonly responses: {
            /** @description Created */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ScrobbleResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 404: components["responses"]["NotFound"];
            /** @description if you are trying to stop an already completed scrobble session within an hour. */
            readonly 409: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": {
                        readonly expires_at?: string;
                        readonly watched_at?: string;
                    };
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-search-type": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description `full` adds overview, ratings, and genres to each match. */
                readonly extended?: "simple" | "full";
                /** @description Items per page. Capped at 50. */
                readonly limit?: number;
                /** @description Page number for paginated endpoints (1-based). */
                readonly page?: components["parameters"]["PageParam"];
                /**
                 * @description Required. The search term — matches `title` and `all_titles[]` across the chosen catalog (movies / TV / anime).
                 *
                 *     Examples: `john wick`, `john wick 2014`, `breaking bad`, `cowboy bebop`.
                 * @example john wick
                 */
                readonly q: string;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Search type.
                 * @example movie
                 */
                readonly type: "tv" | "anime" | "movie";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly "X-Pagination-Item-Count"?: string;
                    readonly "X-Pagination-Limit"?: string;
                    readonly "X-Pagination-Page"?: string;
                    readonly "X-Pagination-Page-Count"?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly (components["schemas"]["SearchByTextMovieItem"] | components["schemas"]["SearchByTextTVItem"] | components["schemas"]["SearchByTextAnimeItem"])[];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-search-file": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: {
            readonly content: {
                readonly "application/json": {
                    /**
                     * @description Filename or path (with folders) to match against the Simkl catalog. Both bare filenames and `/path/to/show/SxxEyy.mkv` style paths are accepted. The alias `File` (capital F) is also accepted for legacy clients.
                     * @example Were.The.Fugawis.S01E01E02.WS.DSR.x264-NY2.mkv
                     * @example /series/The Office/Season 4/The Office [401] Fun Run.avi
                     */
                    readonly file: string;
                    /** @description Optional file hash for additional disambiguation. Pass through if your scrobble integration computes one; safe to omit. */
                    readonly hash?: string;
                    /**
                     * @description For multi-part filenames (e.g. `S01E01E02` = two episodes in one file), the 1-based part index you want metadata for. Default `1`.
                     * @example 1
                     */
                    readonly part?: number;
                    /** @description Optional pre-processing hint for the filename parser. Most clients can omit. */
                    readonly process?: string;
                };
            };
        };
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["SearchByFileEpisodeMatch"] | components["schemas"]["SearchByFileShowMatch"] | components["schemas"]["SearchByFileMovieMatch"] | readonly unknown[] | null;
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-search-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description AniFox / anfo.org ID. Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example 12345
                 */
                readonly anfo?: string;
                /**
                 * @description AniDB ID. All other parameters can be empty if this one specified.
                 * @example 10846
                 */
                readonly anidb?: number;
                /**
                 * @description AniList ID
                 * @example 21
                 */
                readonly anilist?: number;
                /**
                 * @description Anime-Planet ID
                 * @example one-piece
                 */
                readonly animeplanet?: string;
                /**
                 * @description aniSearch ID
                 * @example 2227
                 */
                readonly anisearch?: number;
                /**
                 * @description Anime News Network (ANN) ID. Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example 4658
                 */
                readonly ann?: number;
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Letterboxd alias — same as `letterboxd`. Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example parasite-2019
                 */
                readonly boxd?: string;
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Crunchyroll ID. You can pass episode ID or url ID(sword-art-online)
                 * @example 656641
                 */
                readonly crunchyroll?: string;
                /**
                 * @description hulu_id. All other parameters can be empty if this one specified.
                 * @example 752375
                 */
                readonly hulu?: number;
                /**
                 * @description can be IMDB ID or full IMDB URL. All other parameters can be empty if this one specified.
                 * @example tt1972591
                 */
                readonly imdb?: string;
                /**
                 * @description Kitsu ID
                 * @example 12
                 */
                readonly kitsu?: number;
                /**
                 * @description Letterboxd film slug (movies). Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example parasite-2019
                 */
                readonly letterboxd?: string;
                /**
                 * @description LiveChart ID
                 * @example 321
                 */
                readonly livechart?: number;
                /**
                 * @description MyAnimeList `id`.
                 * @example 4246
                 */
                readonly mal?: number;
                /**
                 * @description MyDramaList slug or ID (Korean / Asian dramas). Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example crash-landing-on-you
                 */
                readonly mdl?: string;
                /**
                 * @description Netflix `movieid`, this parameter is in beta and may not work.
                 * @example 70210890
                 */
                readonly netflix?: number;
                /**
                 * @description Simkl `id`.
                 * @example 2090
                 */
                readonly simkl?: number;
                /**
                 * @description TV show, anime, or movie title. If this title has more then 1 item then null will be returned, add more fields to narrow down the search to 1 item(such as type,year etc.)
                 * @example The Walking Dead
                 */
                readonly title?: string;
                /**
                 * @description The Movie Database (TMDb) ID. All other parameters can be empty if this one specified. `type` parameter is required if you want to search for TV Shows
                 * @example 76757
                 */
                readonly tmdb?: number;
                /**
                 * @description Trakt URL slug. Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example stranger-things
                 */
                readonly traktslug?: string;
                /**
                 * @description TV.com ID (legacy). Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example 12345
                 */
                readonly tvcom?: string;
                /**
                 * @description TVDB ID. All other parameters can be empty if this one specified.
                 * @example 153021, the-walking-dead
                 */
                readonly tvdb?: string;
                /** @description Only used when sending tmdb. */
                readonly type?: "show" | "movie";
                /**
                 * @description release year.
                 * @example 2010
                 */
                readonly year?: number;
                /**
                 * @description Zap2it (TVScheduleDirect) ID. Returns the matching Simkl title(s). See [Standard media objects → Supported ID keys](/conventions/standard-media-objects#supported-id-keys).
                 * @example SH00726133
                 */
                readonly zap2it?: string;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Array of matching catalog records — `[]` when no record matches the supplied IDs. There is no `404` for unknown IDs; an empty array is the not-found shape (Type 3 null — see [Null and missing values](/conventions/null-values)). */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["SearchByIdResultItem"][];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-search-random": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description ISO 3166-1 alpha-2 country code (e.g. `us`, `jp`). Restricts results to titles released in that country. */
                readonly country?: string;
                /**
                 * @description TV Shows, Anime and Movies have their own genres.
                 *
                 *     **Movies**:
                 *     action, adventure, animation, comedy, crime, documentary, drama, erotica, family, fantasy, foreign, history, horror, music, mystery, romance, science-fiction, thriller, tv-movie, war, western
                 *     **TV:**
                 *     action, adventure, animation, awards-show, children, comedy, crime, documentary, drama, erotica, family, fantasy, food, game-show, history, home-and-garden, horror, indie, korean-drama, martial-arts, mini-series, musical, mystery, news, podcast, reality, romance, science-fiction, soap, special-interest, sport, suspense, talk-show, thriller, travel, war, western
                 *     **Anime:**
                 *     action, adventure, cars, comedy, dementia, demons, drama, ecchi, fantasy, game, harem, historical, horror, josei, kids, magic, martial-arts, mecha, military, music, mystery, parody, police, psychological, romance, samurai, school, sci-fi, seinen, shoujo, shoujo-ai, shounen, shounen-ai, slice-of-life, space, sports, super-power, supernatural, thriller, vampire, yaoi, yuri
                 * @example comedy
                 */
                readonly genre?: string;
                /**
                 * @description if >0 specified it returns 2 dimensional array with multiple results
                 * @example 10
                 */
                readonly limit?: number;
                /**
                 * @description maximum rank allowed
                 * @example 2000
                 */
                readonly rank_limit?: number;
                /**
                 * @description max value is 10. Random search for TV Shows and Movies will be performed using IMDB ratings. Anime are based on MAL ratings.
                 * @example 5
                 */
                readonly rating_from?: number;
                /** @example 10 */
                readonly rating_to?: number;
                /** @description Finds random TV Show, Anime or Movie. */
                readonly service?: "simkl" | "netflix" | "crunchy" | "hulu";
                /**
                 * @description Restricts the random pick to one domain. Omit to let the server pick a domain first (movie / tv / anime — uniform random across all three).
                 * @example tv
                 */
                readonly type?: "movie" | "tv" | "anime";
                /**
                 * @description First released movie starts from 1920.
                 * @example 2004
                 */
                readonly year_from?: number;
                /** @example 2010 */
                readonly year_to?: number;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        /** @description Body is optional — pass filters as query parameters or as a JSON body. */
        readonly requestBody?: {
            readonly content: {
                readonly "application/json": unknown;
            };
        };
        readonly responses: {
            /** @description OK — single object (when `limit` omitted), array (when `limit` set), or not-found object. */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["SearchRandomItem"] | components["schemas"]["SearchRandomItemArray"] | components["schemas"]["SearchRandomNotFound"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-sync-activities": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["Activities"];
                };
            };
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-sync-add-to-list": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                /**
                 * @example {
                 *       "movies": [
                 *         {
                 *           "title": "Terminator 3: Rise of the Machines",
                 *           "to": "completed",
                 *           "year": "2003",
                 *           "added_at": "2014-09-01T09:10:11.000Z",
                 *           "watched_at": "2014-10-10T22:10:00.000Z",
                 *           "ids": {
                 *             "imdb": "tt0181852",
                 *             "tmdb": "296",
                 *             "simkl": 53536
                 *           }
                 *         },
                 *         {
                 *           "to": "plantowatch",
                 *           "ids": {
                 *             "simkl": 210728
                 *           }
                 *         }
                 *       ],
                 *       "shows": [
                 *         {
                 *           "to": "watching",
                 *           "title": "Attack on Titan",
                 *           "year": 2013,
                 *           "ids": {
                 *             "simkl": 39687,
                 *             "mal": "16498",
                 *             "tvdb": "267440",
                 *             "imdb": "tt2560140",
                 *             "anidb": "9541"
                 *           }
                 *         },
                 *         {
                 *           "title": "The Walking Dead",
                 *           "year": 2010,
                 *           "to": "completed",
                 *           "ids": {
                 *             "simkl": 2090,
                 *             "tvdb": "153021",
                 *             "imdb": "tt1520211"
                 *           }
                 *         }
                 *       ]
                 *     }
                 */
                readonly "application/json": components["schemas"]["AddToListRequest"];
            };
        };
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "added": {
                     *         "movies": [
                     *           {
                     *             "title": "Terminator 3: Rise of the Machines",
                     *             "to": "completed",
                     *             "year": "2003",
                     *             "added_at": "2014-09-01T09:10:11.000Z",
                     *             "watched_at": "2014-10-10T22:10:00.000Z",
                     *             "ids": {
                     *               "imdb": "tt0181852",
                     *               "tmdb": "296",
                     *               "simkl": 53536
                     *             }
                     *           },
                     *           {
                     *             "to": "plantowatch",
                     *             "ids": {
                     *               "simkl": 210728
                     *             }
                     *           }
                     *         ],
                     *         "shows": [
                     *           {
                     *             "to": "watching",
                     *             "title": "Attack on Titan",
                     *             "year": 2013,
                     *             "ids": {
                     *               "simkl": 39687,
                     *               "mal": "16498",
                     *               "tvdb": "267440",
                     *               "imdb": "tt2560140",
                     *               "anidb": "9541"
                     *             }
                     *           },
                     *           {
                     *             "title": "The Walking Dead",
                     *             "year": 2010,
                     *             "to": "watching",
                     *             "ids": {
                     *               "simkl": 2090,
                     *               "tvdb": "153021",
                     *               "imdb": "tt1520211"
                     *             }
                     *           }
                     *         ]
                     *       },
                     *       "not_found": {
                     *         "movies": [
                     *           {
                     *             "ids": {
                     *               "imdb": "tt0000222"
                     *             }
                     *           }
                     *         ],
                     *         "shows": []
                     *       }
                     *     }
                     */
                    readonly "application/json": components["schemas"]["AddToListResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-sync-all-items-type-status": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Opt into rewatch tracking. When `yes`, `POST /sync/history` records an additional rewatch session instead of being a no-op for already-watched items, and `GET /sync/all-items` returns one extra entry per saved rewatch session alongside the item's normal entry. Available to Simkl **Pro** and **VIP** users — non-Pro callers see no effect even with the flag set.
                 *
                 *     ⚠️ **Do not enable this flag until you've read the [Rewatches guide](/guides/rewatches) end-to-end and implemented the precautions.** Used carelessly (on retries, on every scrobble event, on importer re-runs, without pinning `rewatch_id` after the first write), it will pollute the user's history stats and rewatches panel with phantom sessions. The flag should be gated behind explicit user intent — a dedicated "Rewatch" button — never on background or automated flows. Also expose a per-user *Track rewatches* toggle in your app's settings (default off) — not every user wants the rewatch-session complexity.
                 *
                 *     Limits: up to **50 rewatches per item** (movie, show, or anime), and any two watch events on the **same item** (movie or episode) must be at least **2 days apart** — a new rewatch within 48 hours of the previous watch of that same item collapses into the same session (it's a rewatch, not a rewind 😄). Full walkthrough — session lifecycle (`active` / `completed` / `closed` with bidirectional transitions), episode-level tracking, reading sessions back from `GET /sync/all-items`, and ready-made code for simkl.com-style UI patterns — in the [Rewatches guide](/guides/rewatches).
                 */
                readonly allow_rewatch?: "yes" | "no";
                /** @description When `movies`, restricts the `anime` results to anime-movie subtype only. */
                readonly anime_type?: components["parameters"]["AllItemsAnimeTypeQuery"];
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description ISO-8601 timestamp. Returns only items updated since this time. Use the value saved from `/sync/activities`. */
                readonly date_from?: string;
                /** @description When `yes`, includes TVDB IDs on each episode in episode-bearing responses. */
                readonly episode_tvdb_id?: "yes";
                /** @description `yes` adds per-episode `watched_at` timestamps to every loaded episode. **Requires `extended=full`** (or `extended=full_anime_seasons`) — it's a modifier on already-loaded episodes, so on its own it does nothing. To also cover `completed` / `dropped` items, combine with `include_all_episodes` (which itself also requires `extended=full`). Pair with `date_from` for continuous sync — significantly larger response. */
                readonly episode_watched_at?: "yes";
                /**
                 * @description Controls response richness. Omit for the default (summary fields only — status, counters, `last_watched` / `next_to_watch` markers, no episode arrays).
                 *
                 *     - `simkl_ids_only` — smallest payload: just `ids.simkl` per item. Ideal for the deletion-reconciliation diff in continuous sync.
                 *     - `ids_only` — same, plus external IDs (`imdb`, `tmdb`, `tvdb`, `mal`, …).
                 *     - `full` — **required to get the per-episode `seasons[].episodes[]` arrays**; without it, `episode_watched_at` and `include_all_episodes` do nothing. Necessary but not always sufficient: on its own it loads episodes for `watching` / `hold` / `plantowatch` items only — `completed` and `dropped` additionally need `include_all_episodes`. The only extra *metadata* field it adds is `runtime`.
                 *     - `full_anime_seasons` — like `full`, plus TVDB season/episode mapping on anime (`mapped_tvdb_seasons` at the show level, a `tvdb` block per episode).
                 *
                 *     **This endpoint does not return `overview`, `fanart`, `genres`, or `ratings` at any `extended` value** — it returns watch state plus a compact item stub (`title`, `poster`, `year`, `ids`, and `runtime` on `full`). For catalog metadata, call the detail endpoints ([`/movies/{id}`](/api-reference/simkl/get-movie), [`/tv/{id}`](/api-reference/simkl/get-tv-show), [`/anime/{id}`](/api-reference/simkl/get-anime)).
                 *
                 *     Large payload on `full` / `full_anime_seasons` — pair with `date_from` for continuous sync. The one expected full-library use is a one-time episode baseline on first sync (see the [Sync guide → Phase 1](/guides/sync#phase-1-initial-sync)).
                 */
                readonly extended?: "full" | "full_anime_seasons" | "simkl_ids_only" | "ids_only";
                /**
                 * @description Three-value flag that controls per-episode loading on canonical entries. **Requires `extended=full`** — it has no effect on its own.
                 *
                 *     - `no` *(default)* — Episode lists are loaded only for items in `watching`, `plantowatch`, and `hold` statuses. Items in `completed` and `dropped` skip episode loading entirely (you get only `watched_episodes_count`).
                 *     - `yes` — Load episode lists for **every** status. For completed entries with no per-episode data recorded, synthesizes virtual episode rows stamped with the item's last-watched time (the same timestamp is shared across all synthesized rows). Complete coverage, approximate dates.
                 *     - `original` — Load episode lists for every status, but **skip** virtual-episode synthesis. Completed entries get only their real recorded rows with real dates — which can be **fewer** than `watched_episodes_count` for an item the user marked complete in a single action. Treat the count as authoritative for how many episodes are watched, and the rows for which ones and when.
                 *
                 *     Independent of `allow_rewatch=yes` — combine the two when you need both canonical episode lists AND rewatch session episode lists in one response. Pair with `date_from` for continuous sync since the response can be much larger when episodes load for completed-bucket items.
                 */
                readonly include_all_episodes?: "yes" | "original" | "no";
                /**
                 * @description `en` forces English titles. It's the only accepted value — any other value is ignored and titles fall back to the user's profile language.
                 * @example en
                 */
                readonly language?: components["parameters"]["AllItemsLanguageQuery"];
                /** @description `yes` includes the user's per-item `memo` object (`text` capped at 140 chars, plus `is_private`) in addition to all other data. Field name is singular `memo`; empty memos render as `{}`. */
                readonly memos?: "yes";
                /** @description When `yes`, attaches a `next_to_watch_info` object to each watched item, indicating the next episode to watch. */
                readonly next_watch_info?: "yes";
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /** @description One of `watching`, `plantowatch`, `hold`, `completed`, `dropped`, or `all`. Movies accept only `plantowatch`, `completed`, `dropped`, and `all`; TV and anime accept all six. Pass `all` to skip filtering on status — `/sync/all-items/{type}/all` returns every status for that type. */
                readonly status: components["schemas"]["WatchlistStatus"];
                /** @description One of `shows`, `movies`, `anime`, or `all`. Pass `all` to skip filtering on type even when the runtime accepts the segment-less form, so for spec strictness this is `true`. To call without it in practice, just drop the segment from the URL. */
                readonly type: "movies" | "shows" | "anime" | "all";
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /**
             * @description Top-level dict keyed by `shows`, `movies`, and `anime`. **Keys are present only when there's at least one item in that bucket** — filtered calls (`/movies/completed`) return just that key; an empty library returns `{}`.
             *
             *     The per-item shape is `AllItemsEntry` — its fields are gated on the query parameters (`extended`, `memos`, `next_watch_info`, `episode_watched_at`, `episode_tvdb_id`, `allow_rewatch`, etc.). See the schema and the examples below for what each modifier adds.
             */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["AllItemsResponse"];
                };
            };
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-sync-history": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Opt into rewatch tracking. When `yes`, `POST /sync/history` records an additional rewatch session instead of being a no-op for already-watched items, and `GET /sync/all-items` returns one extra entry per saved rewatch session alongside the item's normal entry. Available to Simkl **Pro** and **VIP** users — non-Pro callers see no effect even with the flag set.
                 *
                 *     ⚠️ **Do not enable this flag until you've read the [Rewatches guide](/guides/rewatches) end-to-end and implemented the precautions.** Used carelessly (on retries, on every scrobble event, on importer re-runs, without pinning `rewatch_id` after the first write), it will pollute the user's history stats and rewatches panel with phantom sessions. The flag should be gated behind explicit user intent — a dedicated "Rewatch" button — never on background or automated flows. Also expose a per-user *Track rewatches* toggle in your app's settings (default off) — not every user wants the rewatch-session complexity.
                 *
                 *     Limits: up to **50 rewatches per item** (movie, show, or anime), and any two watch events on the **same item** (movie or episode) must be at least **2 days apart** — a new rewatch within 48 hours of the previous watch of that same item collapses into the same session (it's a rewatch, not a rewind 😄). Full walkthrough — session lifecycle (`active` / `completed` / `closed` with bidirectional transitions), episode-level tracking, reading sessions back from `GET /sync/all-items`, and ready-made code for simkl.com-style UI patterns — in the [Rewatches guide](/guides/rewatches).
                 * @example yes
                 */
                readonly allow_rewatch?: components["parameters"]["AllowRewatchQuery"];
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description When `yes`, suppresses the implicit episode auto-fill that happens when you POST a show without explicit `seasons`/`episodes`. Use when the client manages episode-level state itself. */
                readonly skip_auto_watching?: "yes";
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["HistoryRequest"];
            };
        };
        readonly responses: {
            /** @description Success */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["HistoryAddResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-sync-history-remove": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["HistoryRequest"];
            };
        };
        readonly responses: {
            /** @description Counts of items affected, plus any IDs Simkl could not match. */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["HistoryRemoveResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-sync-playback-all": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description Filter sessions from this date */
                readonly date_from?: components["parameters"]["PlaybackDateFromQuery"];
                /** @description Filter sessions until this date */
                readonly date_to?: components["parameters"]["PlaybackDateToQuery"];
                /** @description When `true`, hides items already watched after the pause was created. */
                readonly hide_watched?: components["parameters"]["PlaybackHideWatchedQuery"];
                /** @description Slice your result to the first N items. Default: 10000 */
                readonly limit?: components["parameters"]["PlaybackLimitQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            readonly 200: components["responses"]["PlaybackListResponse"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 404: components["responses"]["NotFound"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "delete-sync-playback-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description The numeric playback-session id to delete. Must be a positive integer — pass values returned in the `id` field of [`GET /sync/playback/{type}`](/api-reference/simkl/get-playback-sessions). Non-numeric ids return `404 url_failed`; the literal value `0` is interpreted as "no id" and falls through to the list handler (see Warning above).
                 * @example 10916890
                 */
                readonly id: number;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Session deleted. */
            readonly 204: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content?: never;
            };
            readonly 401: components["responses"]["Unauthorized"];
            /** @description The id does not match a playback session for this user, OR the id segment is non-numeric. The `error` field disambiguates: `empty` = no such session; `url_failed` = bad URL shape. */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-sync-playback-type": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description Filter sessions from this date */
                readonly date_from?: components["parameters"]["PlaybackDateFromQuery"];
                /** @description Filter sessions until this date */
                readonly date_to?: components["parameters"]["PlaybackDateToQuery"];
                /** @description When `true`, hides items already watched after the pause was created. */
                readonly hide_watched?: components["parameters"]["PlaybackHideWatchedQuery"];
                /** @description Slice your result to the first N items. Default: 10000 */
                readonly limit?: components["parameters"]["PlaybackLimitQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description `episodes` or `movies` to filter by item type. To get all paused playbacks of both kinds, call `GET /sync/playback`. Strictness; drop the segment from the URL to call without it.
                 * @example movies
                 */
                readonly type: components["parameters"]["PlaybackTypeQuery"];
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            readonly 200: components["responses"]["PlaybackListResponse"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 404: components["responses"]["NotFound"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-sync-ratings": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                /**
                 * @example {
                 *       "movies": [
                 *         {
                 *           "title": "Terminator 3: Rise of the Machines",
                 *           "rating": 8,
                 *           "rated_at": "2014-09-01T09:10:11.000Z",
                 *           "year": "2003",
                 *           "ids": {
                 *             "imdb": "tt0181852",
                 *             "tmdb": "296",
                 *             "simkl": 53536
                 *           }
                 *         },
                 *         {
                 *           "rating": 6,
                 *           "ids": {
                 *             "simkl": 210728
                 *           }
                 *         }
                 *       ],
                 *       "shows": [
                 *         {
                 *           "title": "Attack on Titan",
                 *           "year": 2013,
                 *           "rating": 10,
                 *           "ids": {
                 *             "simkl": 39687,
                 *             "mal": "16498",
                 *             "tvdb": "267440",
                 *             "imdb": "tt2560140",
                 *             "anidb": "9541"
                 *           }
                 *         }
                 *       ]
                 *     }
                 */
                readonly "application/json": components["schemas"]["RatingsAddRequest"];
            };
        };
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "added": {
                     *         "movies": 2,
                     *         "shows": 1,
                     *         "statuses": [
                     *           {
                     *             "request": {
                     *               "title": "Terminator 3: Rise of the Machines",
                     *               "year": "2003",
                     *               "rated_at": "2014-09-01T09:10:11.000Z",
                     *               "rating": 8,
                     *               "ids": {
                     *                 "imdb": "tt0181852",
                     *                 "tmdb": "296",
                     *                 "simkl": 53536
                     *               }
                     *             },
                     *             "response": {
                     *               "status": "completed"
                     *             }
                     *           },
                     *           {
                     *             "request": {
                     *               "rating": 6,
                     *               "ids": {
                     *                 "simkl": 210728
                     *               }
                     *             },
                     *             "response": {
                     *               "status": "completed"
                     *             }
                     *           },
                     *           {
                     *             "request": {
                     *               "title": "Attack on Titan",
                     *               "year": 2013,
                     *               "rating": 10,
                     *               "ids": {
                     *                 "simkl": 39687,
                     *                 "mal": "16498",
                     *                 "tvdb": "267440",
                     *                 "imdb": "tt2560140",
                     *                 "anidb": "9541"
                     *               }
                     *             },
                     *             "response": {
                     *               "status": "watching"
                     *             }
                     *           }
                     *         ]
                     *       },
                     *       "not_found": {
                     *         "movies": [],
                     *         "shows": []
                     *       }
                     *     }
                     */
                    readonly "application/json": components["schemas"]["RatingsAddResponse"];
                };
            };
            /** @description Success */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["RatingsAddResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-user-ratings": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description ISO-8601 timestamp. Returns only items updated since this time. Use the value saved from `/sync/activities`.
                 * @example 2024-05-01T12:00:00Z
                 */
                readonly date_from?: components["parameters"]["DateFromParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Which rating bucket(s) to return. Accepted forms:
                 *
                 *     - A single value `1`–`10` (e.g. `9`).
                 *     - A comma-separated list (e.g. `8,9,10`).
                 *     - To get **every rated item** of this type, pass the full list: `1,2,3,4,5,6,7,8,9,10`. This is the only way to scope the response to actually-rated items — omitting the segment or passing a non-digit value (like `all`) returns the user's entire library for that type, including unrated rows with `user_rating: null`.
                 *
                 *     Values outside `1`–`10` are accepted by the URL parser but never match a real rating, so you'll just get an empty response.
                 * @example 8,9,10
                 */
                readonly rating: components["parameters"]["UserRatingsRatingQuery"];
                /**
                 * @description Which media type to return ratings for. Unrecognized values are silently ignored (no `400`) and you'll get cross-type results back — see the description's "Silent fallbacks" table.
                 * @example anime
                 */
                readonly type: components["parameters"]["UserRatingsTypeQuery"];
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            readonly 200: components["responses"]["UserRatingsListResponse"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-sync-ratings-remove": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody: {
            readonly content: {
                readonly "application/json": components["schemas"]["RatingsRemoveRequest"];
            };
        };
        readonly responses: {
            /** @description Counts of items affected, plus any IDs Simkl could not match. */
            readonly 201: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["RatingsRemoveResponse"];
                };
            };
            readonly 400: components["responses"]["BadRequest"];
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-sync-watched": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Comma-separated combination of `counters`, `episodes`, `specials`. Order does not matter; empty or unknown values are ignored. Examples: `counters`, `episodes,specials`, `counters,episodes,specials`.
                 * @example episodes,specials
                 */
                readonly extended?: string;
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: {
            readonly content: {
                readonly "application/json": components["schemas"]["WatchedLookupRequest"];
            };
        };
        readonly responses: {
            /** @description Array of per-item watch results in input order. */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["WatchedLookupResponse"];
                };
            };
            /** @description Bad request — most commonly fired when `extended=episodes` (or any extended value that triggers per-episode loading) is combined with more than 100 items in a single call. */
            readonly 400: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "max_items",
                     *       "code": 400
                     *     }
                     */
                    readonly "application/json": components["schemas"]["ErrorEnvelope"];
                };
            };
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-tv-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description **Simkl ID** for the item. Simkl IDs are stable, unambiguous, and the response is Cloudflare-cached by Simkl ID, so repeat lookups are very fast.
                 *
                 *     **If you only have an external ID** (IMDb, TMDB, TVDB, MAL, AniDB, etc.), resolve it to a Simkl ID first via [`GET /redirect`](/api-reference/redirect) — it returns the Simkl ID in the `Location` header without a JSON payload, and the follow-up detail call is Cloudflare-cached.
                 * @example 17465
                 */
                readonly id: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ShowDetail"] | readonly unknown[];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-tv-airing-date": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description only data within this date
                 * @example 22-08-2026
                 */
                readonly date?: string;
                /**
                 * @description sort the results by the specified option
                 * @example time
                 */
                readonly sort?: "time" | "rank" | "popularity";
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "title": "Men on a Mission",
                     *         "year": 2026,
                     *         "date": "2026-05-16T09:00:00-04:00",
                     *         "poster": "83/8303720832bdd35c5",
                     *         "rank": 3728,
                     *         "url": "/tv/584618/men-on-a-mission",
                     *         "ids": {
                     *           "simkl_id": 584618,
                     *           "slug": "men-on-a-mission"
                     *         },
                     *         "episode": {
                     *           "season": 12,
                     *           "episode": 18,
                     *           "url": "/tv/584618/men-on-a-mission/season-12/episode-18/"
                     *         }
                     *       },
                     *       {
                     *         "title": "Silence, ça pousse !",
                     *         "year": 2026,
                     *         "date": null,
                     *         "poster": "10/1004590825e591792b",
                     *         "rank": null,
                     *         "url": "/tv/2587369/silence-%C3%A7a-pousse",
                     *         "ids": {
                     *           "simkl_id": 2587369,
                     *           "slug": "silence-%C3%A7a-pousse"
                     *         },
                     *         "episode": {
                     *           "season": 2025,
                     *           "episode": 36,
                     *           "url": "/tv/2587369/silence-%C3%A7a-pousse/season-2025/episode-36/"
                     *         }
                     *       }
                     *     ]
                     */
                    readonly "application/json": readonly {
                        /**
                         * Format: date-time
                         * @description Episode air time as ISO-8601 with `-05:00` offset (Simkl's server timezone). Type 4 null — catalog has no `Airs_Time` for this episode (rare; older or low-data titles). See [Null and missing values](/conventions/null-values).
                         */
                        readonly date: string | null;
                        readonly episode: {
                            /** @description Episode number within the season. */
                            readonly episode: number;
                            /** @description Season number. */
                            readonly season?: number;
                            readonly url: string;
                        };
                        readonly ids: {
                            readonly simkl_id: number;
                            readonly slug: string;
                        };
                        /** @description Image path fragment. Combine with the prefixes in [Image conventions](/conventions/images) — for example `https://wsrv.nl/?url=https://simkl.in/posters/{poster}_m.webp&q=90`. */
                        readonly poster: string;
                        /** @description Simkl popularity rank. Type 4 null when not yet ranked or when the catalog sentinel value (>= 999999) is present. See [Null and missing values](/conventions/null-values). */
                        readonly rank: number | null;
                        readonly title: string;
                        /** @description Relative simkl.com URL. */
                        readonly url: string;
                        /** @description Year extracted from the episode's `Airs_Time`. Type 4 null when no air time on file. See [Null and missing values](/conventions/null-values). */
                        readonly year: number | null;
                    }[];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-best-tv": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Optional. Narrow by show type. Unknown values are ignored. Watch out: `type=documentary` can return a bare `null` body when no documentaries are in the top 60.
                 * @example series
                 */
                readonly type?: components["parameters"]["BestTVTypeParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Which top-rated bucket to return. Unknown values fall back to `all`.
                 * @example all
                 */
                readonly filter: components["parameters"]["BestFilterParam"];
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK — array of items, or bare `null` when a `?type=` filter zeroes the result set. */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["BestResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-tv-episodes-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description **Simkl ID of the TV show** — the parent show's Simkl ID (not an individual episode ID). The endpoint returns the full episode list for that show. Use a Simkl ID directly when you have one — the response is Cloudflare-cached.
                 *
                 *     **If you only have an external ID** (IMDb, TMDB, TVDB), resolve it to a Simkl ID first via [`GET /redirect`](/api-reference/redirect).
                 */
                readonly id: number;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Array of episode entries ordered by season then episode. Specials follow the regular episodes and carry `type: "special"` with no `season`/`episode` numbers. An empty array `[]` is returned for an unknown parent show ID (Type 3 null). */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": readonly components["schemas"]["EpisodeDetail"][];
                };
            };
            /** @description Empty path segment — the path was hit as `/tv/episodes/` or `/anime/episodes/` (no `id`). Provide a Simkl ID for the parent show or anime in the path. See [Standard media objects -> Supported ID keys](/conventions/standard-media-objects#supported-id-keys). */
            readonly 400: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["ErrorEnvelope"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-tv-genres": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /** @description Items per page. Capped at 60. */
                readonly limit?: components["parameters"]["LimitGenresParam"];
                /** @description Page number for paginated endpoints (1-based). */
                readonly page?: components["parameters"]["PageParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description ISO 3166-1 alpha-2 country code or `all`.
                 * @example us
                 */
                readonly country: string;
                /**
                 * @description TV genre slug, or `all`. See description for the full set.
                 * @example drama
                 */
                readonly genre: string;
                /**
                 * @description Network slug (`hbo`, `netflix`, `apple-tv`, `prime-video`, …) or `all`.
                 * @example hbo
                 */
                readonly network: string;
                /** @example popular-this-month */
                readonly sort: "popular-this-week" | "popular-this-month" | "popular-all-time" | "rank" | "release-date" | "voted" | "watched";
                /** @example all */
                readonly type: "all" | "series" | "mini-series" | "specials";
                /**
                 * @description `all`, single year, or decade. Bogus values silently fall back to `all`.
                 * @example 2010s
                 */
                readonly year: string;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    /** @description Total number of items across all pages. */
                    readonly "X-Pagination-Item-Count"?: string;
                    /** @description Items per page (after clamp; max 60). */
                    readonly "X-Pagination-Limit"?: string;
                    /** @description Current page (after clamp). */
                    readonly "X-Pagination-Page"?: string;
                    /** @description Total number of pages. */
                    readonly "X-Pagination-Page-Count"?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["GenresResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-tv-premieres": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Items per page. Maximum 60 — higher values are reduced to 60.
                 * @example 60
                 */
                readonly limit?: components["parameters"]["PremieresLimitParam"];
                /**
                 * @description Page number (1-based). Maximum 20.
                 * @example 1
                 */
                readonly page?: components["parameters"]["PremieresPageParam"];
                /**
                 * @description Optional. Narrow by show type. Unknown values are ignored — you get the full list.
                 * @example series
                 */
                readonly type?: components["parameters"]["PremieresTVTypeParam"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description `new` for recent releases (sorted newest first), `soon` for upcoming titles (sorted soonest first). Anything other than `new` behaves like `soon`.
                 * @example new
                 */
                readonly param: components["parameters"]["PremieresParam"];
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description OK — array of items. Shape depends on `{param}` (see `oneOf` branches). */
            readonly 200: {
                headers: {
                    /** @description Total number of items across all pages. */
                    readonly "X-Pagination-Item-Count"?: string;
                    /** @description Items per page (after clamp; max 60). */
                    readonly "X-Pagination-Limit"?: string;
                    /** @description Current page (after clamp). */
                    readonly "X-Pagination-Page"?: string;
                    /** @description Total number of pages. */
                    readonly "X-Pagination-Page-Count"?: string;
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["PremieresResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-users-user-id-stats": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Target user's numeric Simkl id (positive integer). For the authenticated user, first call [`POST /users/settings`](/api-reference/simkl/get-user-settings) and pass back `account.id`. Passing `0` returns `404 user_id_failed`.
                 * @example 51
                 */
                readonly user_id: number;
            };
            readonly cookie?: never;
        };
        /** @description This endpoint takes no body — it's `POST` for historical reasons. */
        readonly requestBody?: {
            readonly content: {
                /** @example {} */
                readonly "application/json": unknown;
            };
        };
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "total_mins": 908554,
                     *       "movies": {
                     *         "total_mins": 171969,
                     *         "plantowatch": {
                     *           "mins": 18938,
                     *           "count": 173
                     *         },
                     *         "completed": {
                     *           "mins": 171852,
                     *           "count": 1558
                     *         }
                     *       },
                     *       "tv": {
                     *         "total_mins": 242560,
                     *         "watching": {
                     *           "watched_episodes_count": 2612,
                     *           "count": 41,
                     *           "left_to_watch_episodes": 10276,
                     *           "left_to_watch_mins": 411040,
                     *           "total_episodes_count": 12888
                     *         },
                     *         "hold": {
                     *           "watched_episodes_count": 1157,
                     *           "count": 41,
                     *           "left_to_watch_episodes": 828,
                     *           "left_to_watch_mins": 33120,
                     *           "total_episodes_count": 1985
                     *         },
                     *         "plantowatch": {
                     *           "watched_episodes_count": 243,
                     *           "count": 118,
                     *           "left_to_watch_episodes": 12961,
                     *           "left_to_watch_mins": 518440,
                     *           "total_episodes_count": 13204
                     *         },
                     *         "completed": {
                     *           "watched_episodes_count": 2111,
                     *           "count": 55
                     *         }
                     *       },
                     *       "anime": {
                     *         "total_mins": 494025,
                     *         "watching": {
                     *           "watched_episodes_count": 1747,
                     *           "count": 21,
                     *           "left_to_watch_episodes": 410,
                     *           "left_to_watch_mins": 10250,
                     *           "total_episodes_count": 2157
                     *         },
                     *         "hold": {
                     *           "watched_episodes_count": 97,
                     *           "count": 23,
                     *           "left_to_watch_episodes": 462,
                     *           "left_to_watch_mins": 11550,
                     *           "total_episodes_count": 559
                     *         },
                     *         "plantowatch": {
                     *           "watched_episodes_count": 2324,
                     *           "count": 719,
                     *           "left_to_watch_episodes": 7829,
                     *           "left_to_watch_mins": 195725,
                     *           "total_episodes_count": 10153
                     *         },
                     *         "completed": {
                     *           "watched_episodes_count": 17255,
                     *           "count": 1291
                     *         }
                     *       },
                     *       "watched_last_week": {
                     *         "total_mins": 130,
                     *         "movies_mins": 130,
                     *         "tv_mins": 0,
                     *         "anime_mins": 0
                     *       }
                     *     }
                     */
                    readonly "application/json": components["schemas"]["UserStats"];
                };
            };
            /** @description The target user's profile is private and the requester does not have access. */
            readonly 403: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "private_profile",
                     *       "code": 403
                     *     }
                     */
                    readonly "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description `user_id` is `0` or any non-positive integer. There is no shortcut for the authenticated user — always pass the real numeric id from `account.id` (returned by `POST /users/settings`). */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "user_id_failed",
                     *       "code": 404
                     *     }
                     */
                    readonly "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "get-users-recently-watched-background-user-id": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
                /**
                 * @description Switches the response mode:
                 *
                 *     - **Omitted** (no `image` param) → `200` with JSON metadata (`id`, `url`, `title`, `poster`, `fanart`).
                 *     - `image=poster` → `302` redirect to the poster JPG on `simkl.net/posters/`.
                 *     - `image=fanart` → `302` redirect to the fanart JPG on `simkl.net/fanart/`.
                 *
                 *     The two redirect modes are designed to drop straight into an `<img src="…">` tag — no JSON parsing or string concatenation needed.
                 * @example fanart
                 */
                readonly image?: "poster" | "fanart";
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path: {
                /**
                 * @description Simkl user id which has public privacy settings.
                 * @example 51
                 */
                readonly user_id: number;
            };
            readonly cookie?: never;
        };
        readonly requestBody?: never;
        readonly responses: {
            /** @description Returned when `?image=` is omitted. JSON metadata about the user's most recently watched item. */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    readonly "application/json": components["schemas"]["RecentlyWatchedBackground"];
                };
            };
            /** @description Returned for `?image=poster` or `?image=fanart`. Body is empty; the JPG URL is in the `Location` header. Drop the request URL straight into `<img src="…">`; the browser follows the redirect automatically and renders the image. */
            readonly 302: {
                headers: {
                    /** @description Fully-qualified URL of the JPG on `simkl.net`. Format: `https://simkl.net/posters/<poster_key>_0.jpg` for `?image=poster`, `https://simkl.net/fanart/<fanart_key>_0.jpg` for `?image=fanart`. */
                    readonly Location?: string;
                    readonly [name: string]: unknown;
                };
                content?: never;
            };
            /** @description `user_id` is non-numeric, `0`, or otherwise invalid (the path matcher requires a positive integer). */
            readonly 404: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "user_id_failed",
                     *       "code": 404
                     *     }
                     */
                    readonly "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
    readonly "post-users-settings": {
        readonly parameters: {
            readonly query: {
                /**
                 * @description Short, lowercase identifier for your app (e.g. `plex-scrobbler`, `kodi-bridge`). Helps Simkl identify which apps are using the API.
                 * @example my-app
                 */
                readonly "app-name": components["parameters"]["AppNameQuery"];
                /**
                 * @description Your app's current version (e.g. `1.0`, `2.4.1`). Helps Simkl debug issues you report.
                 * @example 1.0
                 */
                readonly "app-version": components["parameters"]["AppVersionQuery"];
                /**
                 * @description Your **`client_id`** from your [Simkl developer settings](https://simkl.com/settings/developer/). Required on every request.
                 * @example YOUR_CLIENT_ID
                 */
                readonly client_id: components["parameters"]["ClientIdQuery"];
            };
            readonly header: {
                /**
                 * @description Descriptive identifier for your app, ideally `name/version`. Examples: `PlexMediaServer/1.43.1.10540`, `kodi-simkl/0.9.2`, `MyApp/2.4.1 (https://myapp.com)`.
                 * @example my-app/1.0
                 */
                readonly "User-Agent": components["parameters"]["UserAgentHeader"];
            };
            readonly path?: never;
            readonly cookie?: never;
        };
        /** @description This endpoint takes no body — it's `POST` for historical reasons. */
        readonly requestBody?: {
            readonly content: {
                /** @example {} */
                readonly "application/json": unknown;
            };
        };
        readonly responses: {
            /** @description OK */
            readonly 200: {
                headers: {
                    readonly [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "user": {
                     *         "name": "jane_doe",
                     *         "joined_at": "2018-06-12T14:23:08.000Z",
                     *         "gender": "female",
                     *         "avatar": "https://simkl.in/avatars/12/12345678abcdef9/user_100.jpg",
                     *         "bio": "Big into sci-fi shows and slice-of-life anime.",
                     *         "loc": "Lisbon, Portugal",
                     *         "age": "27 years"
                     *       },
                     *       "account": {
                     *         "id": 12345,
                     *         "timezone": "Europe/Lisbon",
                     *         "type": "free"
                     *       }
                     *     }
                     */
                    readonly "application/json": components["schemas"]["UserSettings"];
                };
            };
            readonly 401: components["responses"]["Unauthorized"];
            readonly 412: components["responses"]["ClientIdFailed"];
            readonly 429: components["responses"]["RateLimited"];
            readonly 500: components["responses"]["ServerError"];
        };
    };
}

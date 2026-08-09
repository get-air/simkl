/**
 * Generated from https://api.simkl.org/openapi.json.
 * Do not edit by hand; run `pnpm generate`.
 */
export const simklOperations = [
  {
    "method": "get",
    "operationId": "get-anime-airing-date",
    "path": "/anime/airing"
  },
  {
    "method": "get",
    "operationId": "get-best-anime",
    "path": "/anime/best/{filter}"
  },
  {
    "method": "get",
    "operationId": "get-anime-episodes-id",
    "path": "/anime/episodes/{id}"
  },
  {
    "method": "get",
    "operationId": "get-anime-genres",
    "path": "/anime/genres/{genre}/{type}/{network}/{year}/{sort}"
  },
  {
    "method": "get",
    "operationId": "get-anime-premieres",
    "path": "/anime/premieres/{param}"
  },
  {
    "method": "get",
    "operationId": "get-anime-id",
    "path": "/anime/{id}"
  },
  {
    "method": "get",
    "operationId": "get-movies-genres",
    "path": "/movies/genres/{genre}/{type}/{country}/{year}/{sort}"
  },
  {
    "method": "get",
    "operationId": "get-movies-id",
    "path": "/movies/{id}"
  },
  {
    "method": "get",
    "operationId": "get-oauth-authorize",
    "path": "/oauth/authorize"
  },
  {
    "method": "get",
    "operationId": "get-oauth-pin",
    "path": "/oauth/pin"
  },
  {
    "method": "post",
    "operationId": "post-oauth-token",
    "path": "/oauth/token"
  },
  {
    "method": "get",
    "operationId": "get-ratings-type",
    "path": "/ratings/{type}"
  },
  {
    "method": "get",
    "operationId": "get-changes",
    "path": "/changes"
  },
  {
    "method": "get",
    "operationId": "redirect",
    "path": "/redirect"
  },
  {
    "method": "post",
    "operationId": "post-scrobble-checkin",
    "path": "/scrobble/checkin"
  },
  {
    "method": "post",
    "operationId": "post-scrobble-pause",
    "path": "/scrobble/pause"
  },
  {
    "method": "post",
    "operationId": "post-scrobble-start",
    "path": "/scrobble/start"
  },
  {
    "method": "post",
    "operationId": "post-scrobble-stop",
    "path": "/scrobble/stop"
  },
  {
    "method": "post",
    "operationId": "post-search-file",
    "path": "/search/file"
  },
  {
    "method": "get",
    "operationId": "get-search-id",
    "path": "/search/id"
  },
  {
    "method": "post",
    "operationId": "post-search-random",
    "path": "/search/random"
  },
  {
    "method": "get",
    "operationId": "get-search-type",
    "path": "/search/{type}"
  },
  {
    "method": "get",
    "operationId": "get-sync-activities",
    "path": "/sync/activities"
  },
  {
    "method": "post",
    "operationId": "post-sync-add-to-list",
    "path": "/sync/add-to-list"
  },
  {
    "method": "get",
    "operationId": "get-sync-all-items-type-status",
    "path": "/sync/all-items/{type}/{status}"
  },
  {
    "method": "post",
    "operationId": "post-sync-history",
    "path": "/sync/history"
  },
  {
    "method": "post",
    "operationId": "post-sync-history-remove",
    "path": "/sync/history/remove"
  },
  {
    "method": "delete",
    "operationId": "delete-sync-playback-id",
    "path": "/sync/playback/{id}"
  },
  {
    "method": "get",
    "operationId": "get-sync-playback-all",
    "path": "/sync/playback"
  },
  {
    "method": "get",
    "operationId": "get-sync-playback-type",
    "path": "/sync/playback/{type}"
  },
  {
    "method": "post",
    "operationId": "post-sync-ratings",
    "path": "/sync/ratings"
  },
  {
    "method": "post",
    "operationId": "post-sync-ratings-remove",
    "path": "/sync/ratings/remove"
  },
  {
    "method": "get",
    "operationId": "get-user-ratings",
    "path": "/sync/ratings/{type}/{rating}"
  },
  {
    "method": "post",
    "operationId": "post-sync-watched",
    "path": "/sync/watched"
  },
  {
    "method": "get",
    "operationId": "get-tv-airing-date",
    "path": "/tv/airing"
  },
  {
    "method": "get",
    "operationId": "get-best-tv",
    "path": "/tv/best/{filter}"
  },
  {
    "method": "get",
    "operationId": "get-tv-episodes-id",
    "path": "/tv/episodes/{id}"
  },
  {
    "method": "get",
    "operationId": "get-tv-genres",
    "path": "/tv/genres/{genre}/{type}/{country}/{network}/{year}/{sort}"
  },
  {
    "method": "get",
    "operationId": "get-tv-premieres",
    "path": "/tv/premieres/{param}"
  },
  {
    "method": "get",
    "operationId": "get-tv-id",
    "path": "/tv/{id}"
  },
  {
    "method": "get",
    "operationId": "get-users-recently-watched-background-user-id",
    "path": "/users/recently-watched-background/{user_id}"
  },
  {
    "method": "post",
    "operationId": "post-users-settings",
    "path": "/users/settings"
  },
  {
    "method": "post",
    "operationId": "post-users-user-id-stats",
    "path": "/users/{user_id}/stats"
  },
  {
    "method": "get",
    "operationId": "get-oauth-pin-user-code",
    "path": "/oauth/pin/{user_code}"
  },
  {
    "method": "get",
    "operationId": "get-calendar-rolling",
    "path": "/calendar/{type}.json"
  },
  {
    "method": "get",
    "operationId": "get-calendar-monthly",
    "path": "/calendar/{year}/{month}/{type}.json"
  },
  {
    "method": "get",
    "operationId": "get-trending-combined",
    "path": "/discover/trending/{file}.json"
  },
  {
    "method": "get",
    "operationId": "get-trending-by-type",
    "path": "/discover/trending/{type}/{file}.json"
  },
  {
    "method": "get",
    "operationId": "get-trending-dvd",
    "path": "/discover/dvd/{file}.json"
  }
] as const

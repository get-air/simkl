import type {
  SimklEndpoint,
  SimklEndpointDescriptor,
  SimklMethod,
  SimklPath,
} from "./Types.js"

const endpoint = <const Method extends "get" | "post" | "delete", const Path extends string>(
  method: Method,
  path: Path,
) => ({ method, path })

export const endpointCatalog = {
  anime: {
    details: endpoint("get", "/anime/{id}"),
    airing: endpoint("get", "/anime/airing"),
    best: endpoint("get", "/anime/best/{filter}"),
    episodes: endpoint("get", "/anime/episodes/{id}"),
    genres: endpoint("get", "/anime/genres/{genre}/{type}/{network}/{year}/{sort}"),
    premieres: endpoint("get", "/anime/premieres/{param}"),
  },
  auth: {
    authorize: endpoint("get", "/oauth/authorize"),
    requestPin: endpoint("get", "/oauth/pin"),
    exchangeToken: endpoint("post", "/oauth/token"),
    pollPin: endpoint("get", "/oauth/pin/{user_code}"),
  },
  calendar: {
    rolling: endpoint("get", "/calendar/{type}.json"),
    monthly: endpoint("get", "/calendar/{year}/{month}/{type}.json"),
  },
  changes: {
    recent: endpoint("get", "/changes"),
  },
  movies: {
    details: endpoint("get", "/movies/{id}"),
    genres: endpoint("get", "/movies/genres/{genre}/{type}/{country}/{year}/{sort}"),
  },
  ratings: {
    community: endpoint("get", "/ratings/{type}"),
  },
  redirect: {
    resolve: endpoint("get", "/redirect"),
  },
  scrobble: {
    checkIn: endpoint("post", "/scrobble/checkin"),
    pause: endpoint("post", "/scrobble/pause"),
    start: endpoint("post", "/scrobble/start"),
    stop: endpoint("post", "/scrobble/stop"),
  },
  search: {
    byFile: endpoint("post", "/search/file"),
    byId: endpoint("get", "/search/id"),
    random: endpoint("post", "/search/random"),
    byText: endpoint("get", "/search/{type}"),
  },
  sync: {
    activities: endpoint("get", "/sync/activities"),
    addToList: endpoint("post", "/sync/add-to-list"),
    allItems: endpoint("get", "/sync/all-items/{type}/{status}"),
    addHistory: endpoint("post", "/sync/history"),
    removeHistory: endpoint("post", "/sync/history/remove"),
    deletePlayback: endpoint("delete", "/sync/playback/{id}"),
    allPlayback: endpoint("get", "/sync/playback"),
    playbackByType: endpoint("get", "/sync/playback/{type}"),
    addRatings: endpoint("post", "/sync/ratings"),
    removeRatings: endpoint("post", "/sync/ratings/remove"),
    userRatings: endpoint("get", "/sync/ratings/{type}/{rating}"),
    watched: endpoint("post", "/sync/watched"),
  },
  trending: {
    combined: endpoint("get", "/discover/trending/{file}.json"),
    byType: endpoint("get", "/discover/trending/{type}/{file}.json"),
    dvd: endpoint("get", "/discover/dvd/{file}.json"),
  },
  tv: {
    details: endpoint("get", "/tv/{id}"),
    airing: endpoint("get", "/tv/airing"),
    best: endpoint("get", "/tv/best/{filter}"),
    episodes: endpoint("get", "/tv/episodes/{id}"),
    genres: endpoint("get", "/tv/genres/{genre}/{type}/{country}/{network}/{year}/{sort}"),
    premieres: endpoint("get", "/tv/premieres/{param}"),
  },
  users: {
    recentlyWatchedBackground: endpoint("get", "/users/recently-watched-background/{user_id}"),
    settings: endpoint("post", "/users/settings"),
    stats: endpoint("post", "/users/{user_id}/stats"),
  },
} as const

type BindEndpoint<Descriptor> = Descriptor extends {
  readonly method: infer Method extends SimklMethod
  readonly path: infer Path
}
  ? Path extends SimklPath<Method>
    ? SimklEndpoint<Method, Path>
    : never
  : never

export type SimklEndpoints = {
  readonly [Group in keyof typeof endpointCatalog]: {
    readonly [Name in keyof (typeof endpointCatalog)[Group]]: BindEndpoint<
      (typeof endpointCatalog)[Group][Name]
    >
  }
}

type EndpointGroup = Readonly<Record<string, SimklEndpointDescriptor>>

export const flattenEndpointCatalog = (): ReadonlyArray<SimklEndpointDescriptor> =>
  Object.values(endpointCatalog).flatMap((group: EndpointGroup) => Object.values(group))

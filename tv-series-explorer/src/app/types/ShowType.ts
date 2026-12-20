export interface ShowImageType {
  medium: string,
  original: string,
}

export interface ShowRatingType {
  average: number | null,
}

export interface ShowType {
  id: number,
  name: string,
  language: string | null,
  genres: string[],
  status: string | null,
  runtime: number | null,
  premiered: string | null,
  officialSite: string | null,
  rating: ShowRatingType | null,
  image: ShowImageType | null,
  summary: string | null,
}

export interface ShowSearchType {
  score: number,
  show: ShowType,
}

export interface EpisodeType {
  id: number,
  name: string,
  season: number,
  number: number | null,
  airdate: string | null,
  runtime: number | null,
  image: ShowImageType | null,
  summary: string | null,
}

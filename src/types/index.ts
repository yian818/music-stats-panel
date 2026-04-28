export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: number;
  playCount: number;
  favorite: boolean;
  genre: string;
  cover: string;
  releaseDate: string;
}

export interface PlayStat {
  date: string;
  plays: number;
  duration: number;
}

export interface GenreStat {
  name: string;
  value: number;
}

export interface PopularityData {
  name: string;
  popularity: number;
  playCount: number;
}
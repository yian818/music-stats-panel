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

export type TabType = 'all' | 'favorites' | 'top';

export interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
  payload?: Record<string, unknown>;
}

export interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

export interface PieLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
  value: number;
  name: string;
}

export interface StatsSummaryProps {
  totalSongs: number;
  totalPlayCount: number;
  totalDuration: number;
  favoriteCount: number;
}

export interface SongListProps {
  songs: Song[];
  onToggleFavorite: (id: string) => void;
  loading?: boolean;
  favoritesLoading?: Set<string>;
}

export interface PlayStatsChartProps {
  data: PlayStat[];
  loading?: boolean;
}

export interface PopularityChartProps {
  data: PopularityData[];
  loading?: boolean;
}

export interface GenreChartProps {
  data: GenreStat[];
  loading?: boolean;
}

export interface LoadingState {
  songs: boolean;
  playStats: boolean;
  genreStats: boolean;
  popularityData: boolean;
}

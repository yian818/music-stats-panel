import { Song, PlayStat, GenreStat, PopularityData } from '../types';
import { mockSongs, mockPlayStats, mockGenreStats, mockPopularityData } from '../data/mockData';

const API_DELAY = 600;
const ERROR_RATE = 0;

const simulateApiCall = async <T>(data: T, shouldError: boolean = false): Promise<T> => {
  await new Promise(resolve => setTimeout(resolve, API_DELAY));
  
  if (shouldError || Math.random() < ERROR_RATE) {
    throw new Error('网络请求失败，请稍后重试');
  }
  
  return data;
};

export const fetchSongs = async (): Promise<Song[]> => {
  return simulateApiCall(mockSongs);
};

export const fetchPlayStats = async (): Promise<PlayStat[]> => {
  return simulateApiCall(mockPlayStats);
};

export const fetchGenreStats = async (): Promise<GenreStat[]> => {
  return simulateApiCall(mockGenreStats);
};

export const fetchPopularityData = async (): Promise<PopularityData[]> => {
  return simulateApiCall(mockPopularityData);
};

export const toggleFavoriteApi = async (songId: string, isFavorite: boolean): Promise<{ success: boolean }> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return { success: true };
};

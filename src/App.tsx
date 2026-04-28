import { useState, useMemo, useCallback, useEffect } from 'react';
import { Song, TabType } from './types';
import { useAsyncData, useDebounce } from './hooks';
import {
  fetchSongs,
  fetchPlayStats,
  fetchGenreStats,
  fetchPopularityData,
  toggleFavoriteApi,
} from './services/api';
import { mockPlayStats, mockGenreStats, mockPopularityData } from './data/mockData';
import SongList from './components/SongList';
import PlayStatsChart from './components/PlayStatsChart';
import PopularityChart from './components/PopularityChart';
import GenreChart from './components/GenreChart';
import StatsSummary from './components/StatsSummary';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [songs, setSongs] = useState<Song[]>([]);
  const [favoritesLoading, setFavoritesLoading] = useState<Set<string>>(new Set());

  const debouncedTab = useDebounce(activeTab, 100);

  const {
    data: fetchedSongs,
    loading: songsLoading,
    error: songsError,
    execute: refetchSongs,
    mutate: mutateSongs,
  } = useAsyncData(fetchSongs, {
    immediate: true,
    retryCount: 2,
    retryDelay: 1000,
  });

  const {
    loading: statsLoading,
    error: statsError,
    execute: refetchStats,
  } = useAsyncData(async () => {
    await Promise.all([fetchPlayStats(), fetchGenreStats(), fetchPopularityData()]);
    return true;
  }, {
    immediate: true,
    retryCount: 1,
    retryDelay: 1500,
  });

  useEffect(() => {
    if (fetchedSongs) {
      setSongs(fetchedSongs);
    }
  }, [fetchedSongs]);

  const toggleFavorite = useCallback(async (id: string) => {
    const song = songs.find(s => s.id === id);
    if (!song || favoritesLoading.has(id)) return;

    setFavoritesLoading(prev => new Set(prev).add(id));

    try {
      await toggleFavoriteApi(id, !song.favorite);
      
      const newFavorites = !song.favorite;
      setSongs(prevSongs =>
        prevSongs.map(s =>
          s.id === id ? { ...s, favorite: newFavorites } : s
        )
      );

      mutateSongs(prev =>
        prev?.map(s =>
          s.id === id ? { ...s, favorite: newFavorites } : s
        ) || null
      );
    } catch (error) {
      console.error('切换收藏失败:', error);
    } finally {
      setFavoritesLoading(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }, [songs, favoritesLoading, mutateSongs]);

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  const filteredSongs = useMemo(() => {
    switch (debouncedTab) {
      case 'favorites':
        return songs.filter(song => song.favorite);
      case 'top':
        return [...songs].sort((a, b) => b.playCount - a.playCount).slice(0, 5);
      default:
        return songs;
    }
  }, [songs, debouncedTab]);

  const totalPlayCount = useMemo(() => {
    return songs.reduce((sum, song) => sum + song.playCount, 0);
  }, [songs]);

  const totalDuration = useMemo(() => {
    return songs.reduce((sum, song) => sum + song.duration * song.playCount, 0);
  }, [songs]);

  const favoriteCount = useMemo(() => {
    return songs.filter(song => song.favorite).length;
  }, [songs]);

  const isGlobalLoading = songsLoading || statsLoading;
  const hasError = songsError || statsError;

  if (isGlobalLoading && songs.length === 0) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <LoadingSpinner message="加载中..." />
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🎵 音乐播放统计面板</h1>
        <p>查看您的音乐播放记录和统计数据</p>
      </header>

      <StatsSummary
        totalSongs={songs.length}
        totalPlayCount={totalPlayCount}
        totalDuration={totalDuration}
        favoriteCount={favoriteCount}
      />

      <div className="charts-grid">
        <div className="card">
          <div className="card-header">
            <h2>📊 本周播放统计</h2>
          </div>
          {statsError ? (
            <ErrorMessage
              error={statsError}
              onRetry={refetchStats}
              title="加载统计数据失败"
            />
          ) : (
            <PlayStatsChart data={mockPlayStats} loading={statsLoading} />
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2>🎸 音乐类型分布</h2>
          </div>
          {statsError ? (
            <ErrorMessage
              error={statsError}
              onRetry={refetchStats}
              title="加载类型数据失败"
            />
          ) : (
            <GenreChart data={mockGenreStats} loading={statsLoading} />
          )}
        </div>
      </div>

      <div className="charts-grid-2">
        <div className="card">
          <div className="card-header">
            <h2>🎤 歌手热度排行</h2>
          </div>
          {statsError ? (
            <ErrorMessage
              error={statsError}
              onRetry={refetchStats}
              title="加载热度数据失败"
            />
          ) : (
            <PopularityChart data={mockPopularityData} loading={statsLoading} />
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>🎼 歌曲列表</h2>
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => handleTabChange('all')}
              disabled={songsLoading}
            >
              全部
            </button>
            <button
              className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => handleTabChange('favorites')}
              disabled={songsLoading}
            >
              收藏 ({favoriteCount})
            </button>
            <button
              className={`tab ${activeTab === 'top' ? 'active' : ''}`}
              onClick={() => handleTabChange('top')}
              disabled={songsLoading}
            >
              Top 5
            </button>
          </div>
        </div>
        {songsError ? (
          <ErrorMessage
            error={songsError}
            onRetry={refetchSongs}
            title="加载歌曲列表失败"
          />
        ) : (
          <SongList
            songs={filteredSongs}
            onToggleFavorite={toggleFavorite}
            loading={songsLoading}
            favoritesLoading={favoritesLoading}
          />
        )}
      </div>
    </div>
  );
}

export default App;
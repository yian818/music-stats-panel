import { useState, useMemo, useEffect } from 'react';
import { Song, TabType, LoadingState } from './types';
import { mockSongs, mockPlayStats, mockGenreStats, mockPopularityData } from './data/mockData';
import SongList from './components/SongList';
import PlayStatsChart from './components/PlayStatsChart';
import PopularityChart from './components/PopularityChart';
import GenreChart from './components/GenreChart';
import StatsSummary from './components/StatsSummary';

function App() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [loading, setLoading] = useState<LoadingState>({
    songs: true,
    playStats: true,
    genreStats: true,
    popularityData: true,
  });

  useEffect(() => {
    const loadData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSongs(mockSongs);
      setLoading({
        songs: false,
        playStats: false,
        genreStats: false,
        popularityData: false,
      });
    };

    loadData();
  }, []);

  const toggleFavorite = (id: string) => {
    setSongs(prevSongs =>
      prevSongs.map(song =>
        song.id === id ? { ...song, favorite: !song.favorite } : song
      )
    );
  };

  const filteredSongs = useMemo(() => {
    switch (activeTab) {
      case 'favorites':
        return songs.filter(song => song.favorite);
      case 'top':
        return [...songs].sort((a, b) => b.playCount - a.playCount).slice(0, 5);
      default:
        return songs;
    }
  }, [songs, activeTab]);

  const totalPlayCount = useMemo(() => {
    return songs.reduce((sum, song) => sum + song.playCount, 0);
  }, [songs]);

  const totalDuration = useMemo(() => {
    return songs.reduce((sum, song) => sum + song.duration * song.playCount, 0);
  }, [songs]);

  const favoriteCount = useMemo(() => {
    return songs.filter(song => song.favorite).length;
  }, [songs]);

  const isLoading = Object.values(loading).some(Boolean);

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
          <PlayStatsChart data={mockPlayStats} loading={loading.playStats} />
        </div>

        <div className="card">
          <div className="card-header">
            <h2>🎸 音乐类型分布</h2>
          </div>
          <GenreChart data={mockGenreStats} loading={loading.genreStats} />
        </div>
      </div>

      <div className="charts-grid-2">
        <div className="card">
          <div className="card-header">
            <h2>🎤 歌手热度排行</h2>
          </div>
          <PopularityChart data={mockPopularityData} loading={loading.popularityData} />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>🎼 歌曲列表</h2>
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              全部
            </button>
            <button
              className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              收藏 ({favoriteCount})
            </button>
            <button
              className={`tab ${activeTab === 'top' ? 'active' : ''}`}
              onClick={() => setActiveTab('top')}
            >
              Top 5
            </button>
          </div>
        </div>
        <SongList
          songs={filteredSongs}
          onToggleFavorite={toggleFavorite}
          loading={loading.songs}
        />
      </div>
    </div>
  );
}

export default App;
import { useState, useMemo } from 'react';
import { Song } from './types';
import { mockSongs, mockPlayStats, mockGenreStats, mockPopularityData, formatDuration, formatDurationToHours } from './data/mockData';
import SongList from './components/SongList';
import PlayStatsChart from './components/PlayStatsChart';
import PopularityChart from './components/PopularityChart';
import GenreChart from './components/GenreChart';
import StatsSummary from './components/StatsSummary';

function App() {
  const [songs, setSongs] = useState<Song[]>(mockSongs);
  const [activeTab, setActiveTab] = useState<string>('all');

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

      <div className="dashboard-grid">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h2>📊 本周播放统计</h2>
          <PlayStatsChart data={mockPlayStats} />
        </div>

        <div className="card">
          <h2>🎸 音乐类型分布</h2>
          <GenreChart data={mockGenreStats} />
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h2>🎤 歌手热度排行</h2>
          <PopularityChart data={mockPopularityData} />
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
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
        />
      </div>
    </div>
  );
}

export default App;
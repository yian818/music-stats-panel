import React, { useMemo } from 'react';
import { SongListProps } from '../types';
import { formatDuration } from '../data/mockData';
import LoadingSpinner from './LoadingSpinner';

const SongList: React.FC<SongListProps> = ({ 
  songs, 
  onToggleFavorite, 
  loading = false,
  favoritesLoading = new Set() 
}) => {
  const isSongLoading = (id: string) => favoritesLoading.has(id);

  if (loading) {
    return <LoadingSpinner message="加载歌曲列表..." />;
  }

  if (songs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🎶</div>
        <p className="empty-state-text">暂无歌曲数据</p>
      </div>
    );
  }

  return (
    <div className="song-list">
      {songs.map((song) => {
        const isLoading = isSongLoading(song.id);
        return (
          <div key={song.id} className="song-item" style={{ opacity: isLoading ? 0.6 : 1 }}>
            <div className="song-info">
              <div className="song-title">{song.title}</div>
              <div className="song-artist">{song.artist} · {song.genre}</div>
            </div>
            <div className="song-stats">
              <div className="song-play-count">
                {song.playCount.toLocaleString()} 次
              </div>
              <div className="song-duration">
                {formatDuration(song.duration)}
              </div>
              <button
                className={`favorite-btn ${song.favorite ? 'active' : ''} ${isLoading ? 'btn-loading' : ''}`}
                onClick={() => !isLoading && onToggleFavorite(song.id)}
                title={song.favorite ? '取消收藏' : '添加收藏'}
                aria-label={song.favorite ? '取消收藏' : '添加收藏'}
                disabled={isLoading}
              >
                {!isLoading && (song.favorite ? '❤️' : '🤍')}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(SongList);
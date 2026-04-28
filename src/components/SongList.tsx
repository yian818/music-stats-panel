import React from 'react';
import { Song } from '../types';
import { formatDuration } from '../data/mockData';

interface SongListProps {
  songs: Song[];
  onToggleFavorite: (id: string) => void;
}

const SongList: React.FC<SongListProps> = ({ songs, onToggleFavorite }) => {
  if (songs.length === 0) {
    return (
      <div className="loading">
        <p>暂无歌曲数据</p>
      </div>
    );
  }

  return (
    <div className="song-list">
      {songs.map((song) => (
        <div key={song.id} className="song-item">
          <div className="song-info">
            <div className="song-title">{song.title}</div>
            <div className="song-artist">{song.artist} · {song.genre}</div>
          </div>
          <div className="song-stats">
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', minWidth: '80px', textAlign: 'right' }}>
              {song.playCount} 次播放
            </div>
            <div className="song-duration">
              {formatDuration(song.duration)}
            </div>
            <button
              className={`favorite-btn ${song.favorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(song.id)}
              title={song.favorite ? '取消收藏' : '添加收藏'}
            >
              {song.favorite ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SongList;
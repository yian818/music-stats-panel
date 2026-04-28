import React from 'react';
import { formatDurationToHours } from '../data/mockData';

interface StatsSummaryProps {
  totalSongs: number;
  totalPlayCount: number;
  totalDuration: number;
  favoriteCount: number;
}

const StatsSummary: React.FC<StatsSummaryProps> = ({
  totalSongs,
  totalPlayCount,
  totalDuration,
  favoriteCount,
}) => {
  return (
    <div className="dashboard-grid">
      <div className="card">
        <h2>🎵 总歌曲数</h2>
        <div className="stat-value">{totalSongs}</div>
        <div className="stat-label">首歌曲</div>
      </div>

      <div className="card">
        <h2>▶️ 总播放次数</h2>
        <div className="stat-value">{totalPlayCount.toLocaleString()}</div>
        <div className="stat-label">次播放</div>
      </div>

      <div className="card">
        <h2>⏱️ 总播放时长</h2>
        <div className="stat-value">{formatDurationToHours(totalDuration)}</div>
        <div className="stat-label">听歌时长</div>
      </div>

      <div className="card">
        <h2>❤️ 收藏歌曲</h2>
        <div className="stat-value">{favoriteCount}</div>
        <div className="stat-label">首收藏</div>
      </div>
    </div>
  );
};

export default StatsSummary;
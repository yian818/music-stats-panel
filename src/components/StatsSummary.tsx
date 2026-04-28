import React, { useMemo } from 'react';
import { StatsSummaryProps } from '../types';
import { formatDurationToHours } from '../data/mockData';

const StatsSummary: React.FC<StatsSummaryProps> = ({
  totalSongs,
  totalPlayCount,
  totalDuration,
  favoriteCount,
}) => {
  const stats = useMemo(() => [
    {
      icon: '🎵',
      title: '总歌曲数',
      value: totalSongs,
      label: '首歌曲',
    },
    {
      icon: '▶️',
      title: '总播放次数',
      value: totalPlayCount.toLocaleString(),
      label: '次播放',
    },
    {
      icon: '⏱️',
      title: '总播放时长',
      value: formatDurationToHours(totalDuration),
      label: '听歌时长',
    },
    {
      icon: '❤️',
      title: '收藏歌曲',
      value: favoriteCount,
      label: '首收藏',
    },
  ], [totalSongs, totalPlayCount, totalDuration, favoriteCount]);

  return (
    <div className="dashboard-grid">
      {stats.map((stat, index) => (
        <div key={index} className="card stat-card">
          <h2>{stat.icon} {stat.title}</h2>
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(StatsSummary);
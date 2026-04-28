import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { PlayStatsChartProps, CustomTooltipProps, TooltipPayloadItem } from '../types';
import { formatDurationToHours } from '../data/mockData';
import LoadingSpinner from './LoadingSpinner';

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: '#1e1e1e',
        border: '1px solid #333',
        borderRadius: '12px',
        padding: '12px 16px',
        color: '#fff',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      }}>
        <p style={{ margin: '0 0 8px 0', fontWeight: '600', fontSize: '0.875rem' }}>{label}</p>
        {payload.map((entry: TooltipPayloadItem, index: number) => (
          <p key={index} style={{ margin: '4px 0', color: entry.color, fontSize: '0.8125rem' }}>
            {entry.name}: {entry.name === '播放时长(分钟)' ? formatDurationToHours(entry.value * 60) : `${entry.value} 次`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PlayStatsChart: React.FC<PlayStatsChartProps> = ({ data, loading = false }) => {
  if (loading) {
    return <LoadingSpinner message="加载播放统计..." />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📊</div>
        <p className="empty-state-text">暂无播放统计数据</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 5,
          }}
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#b3b3b3"
            tick={{ fill: '#b3b3b3', fontSize: 12 }}
            axisLine={{ stroke: '#2a2a2a' }}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            stroke="#1db954"
            tick={{ fill: '#1db954', fontSize: 11 }}
            orientation="left"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="right"
            stroke="#8884d8"
            tick={{ fill: '#8884d8', fontSize: 11 }}
            orientation="right"
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
          <Legend
            wrapperStyle={{ color: '#b3b3b3', paddingTop: '10px', fontSize: '0.8125rem' }}
            iconType="circle"
          />
          <Bar
            yAxisId="left"
            dataKey="plays"
            name="播放次数"
            fill="#1db954"
            radius={[6, 6, 0, 0]}
            maxBarSize={40}
          />
          <Bar
            yAxisId="right"
            dataKey="duration"
            name="播放时长(分钟)"
            fill="#8884d8"
            radius={[6, 6, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(PlayStatsChart);
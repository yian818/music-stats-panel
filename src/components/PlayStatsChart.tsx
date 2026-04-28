import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { PlayStat } from '../types';
import { formatDurationToHours } from '../data/mockData';

interface PlayStatsChartProps {
  data: PlayStat[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: '#1e1e1e',
        border: '1px solid #333',
        borderRadius: '8px',
        padding: '10px',
        color: '#fff'
      }}>
        <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ margin: '4px 0', color: entry.color }}>
            {entry.name}: {entry.name === '播放时长' ? formatDurationToHours(entry.value * 60) : `${entry.value} 次`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PlayStatsChart: React.FC<PlayStatsChartProps> = ({ data }) => {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis
            dataKey="date"
            stroke="#b3b3b3"
            tick={{ fill: '#b3b3b3' }}
          />
          <YAxis
            yAxisId="left"
            stroke="#1db954"
            tick={{ fill: '#1db954' }}
            orientation="left"
          />
          <YAxis
            yAxisId="right"
            stroke="#8884d8"
            tick={{ fill: '#8884d8' }}
            orientation="right"
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#b3b3b3' }} />
          <Bar
            yAxisId="left"
            dataKey="plays"
            name="播放次数"
            fill="#1db954"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            yAxisId="right"
            dataKey="duration"
            name="播放时长(分钟)"
            fill="#8884d8"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PlayStatsChart;
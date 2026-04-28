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
  Cell,
} from 'recharts';
import { PopularityChartProps, CustomTooltipProps, TooltipPayloadItem } from '../types';
import LoadingSpinner from './LoadingSpinner';

const COLORS = ['#1db954', '#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe', '#00C49F', '#FFBB28', '#ff6b81'];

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
            {entry.name}: {entry.value}{entry.name === '热度' ? '%' : ' 次'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PopularityChart: React.FC<PopularityChartProps> = ({ data, loading = false }) => {
  if (loading) {
    return <LoadingSpinner message="加载热度数据..." />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🎤</div>
        <p className="empty-state-text">暂无歌手热度数据</p>
      </div>
    );
  }

  const sortedData = [...data].sort((a, b) => b.popularity - a.popularity);

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={sortedData}
          layout="vertical"
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" horizontal={false} />
          <XAxis
            type="number"
            stroke="#b3b3b3"
            tick={{ fill: '#b3b3b3', fontSize: 11 }}
            domain={[0, 100]}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="name"
            type="category"
            stroke="#b3b3b3"
            tick={{ fill: '#b3b3b3', fontSize: 12 }}
            width={70}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
          <Legend
            wrapperStyle={{ color: '#b3b3b3', paddingTop: '10px', fontSize: '0.8125rem' }}
            iconType="circle"
          />
          <Bar
            dataKey="popularity"
            name="热度"
            radius={[0, 6, 6, 0]}
            maxBarSize={25}
          >
            {sortedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(PopularityChart);
import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { GenreChartProps, CustomTooltipProps, PieLabelProps } from '../types';
import LoadingSpinner from './LoadingSpinner';

const COLORS = ['#1db954', '#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

const renderCustomizedLabel: React.FC<PieLabelProps> = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fontSize: '12px', fontWeight: 'bold' }}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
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
        <p style={{ margin: '4px 0', fontWeight: '600', fontSize: '0.875rem' }}>
          {payload[0].name}: {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

const GenreChart: React.FC<GenreChartProps> = ({ data, loading = false }) => {
  if (loading) {
    return <LoadingSpinner message="加载类型数据..." />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🎸</div>
        <p className="empty-state-text">暂无音乐类型数据</p>
      </div>
    );
  }

  return (
    <div className="chart-container chart-container-small">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 5, right: 0, bottom: 5, left: 0 }}>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={80}
            innerRadius={40}
            dataKey="value"
            nameKey="name"
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ color: '#b3b3b3', paddingTop: '10px', fontSize: '0.8125rem' }}
            iconType="circle"
            formatter={(value: string) => <span style={{ color: '#b3b3b3' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(GenreChart);
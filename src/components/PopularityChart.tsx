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
import { PopularityData } from '../types';

interface PopularityChartProps {
  data: PopularityData[];
}

const COLORS = ['#1db954', '#535353', '#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe', '#00C49F', '#FFBB28'];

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
            {entry.name}: {entry.value}{entry.name === '热度' ? '%' : ' 次'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PopularityChart: React.FC<PopularityChartProps> = ({ data }) => {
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
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis
            type="number"
            stroke="#b3b3b3"
            tick={{ fill: '#b3b3b3' }}
            domain={[0, 100]}
          />
          <YAxis
            dataKey="name"
            type="category"
            stroke="#b3b3b3"
            tick={{ fill: '#b3b3b3' }}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#b3b3b3' }} />
          <Bar
            dataKey="popularity"
            name="热度"
            radius={[0, 4, 4, 0]}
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

export default PopularityChart;
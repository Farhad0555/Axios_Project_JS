import React from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

const Rechevtool = ({ pricingData }) => {
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <ResponsiveContainer width="100%" aspect={1.618}>
        <LineChart data={pricingData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="uv" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Rechevtool;
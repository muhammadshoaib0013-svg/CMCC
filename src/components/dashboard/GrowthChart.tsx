"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

// 14 days mock data with an upward trend
const data = [
  { name: "Day 1", users: 12000 },
  { name: "Day 2", users: 12500 },
  { name: "Day 3", users: 13100 },
  { name: "Day 4", users: 13400 },
  { name: "Day 5", users: 13900 },
  { name: "Day 6", users: 14200 },
  { name: "Day 7", users: 15000 },
  { name: "Day 8", users: 15300 },
  { name: "Day 9", users: 15800 },
  { name: "Day 10", users: 16500 },
  { name: "Day 11", users: 17100 },
  { name: "Day 12", users: 17600 },
  { name: "Day 13", users: 18100 },
  { name: "Day 14", users: 18450 },
];

export function GrowthChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FFD700" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#2A3644" vertical={false} />
        <XAxis 
          dataKey="name" 
          stroke="#C5C6C7" 
          fontSize={12} 
          tickLine={false}
          axisLine={false}
          dy={10}
        />
        <YAxis 
          stroke="#C5C6C7" 
          fontSize={12} 
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'rgba(18, 18, 18, 0.8)', 
            backdropFilter: 'blur(8px)',
            borderColor: '#FFD700', 
            borderRadius: '8px',
            color: '#F3F4F6'
          }}
          itemStyle={{ color: '#FFD700', fontWeight: 'bold' }}
        />
        <Area 
          type="monotone" 
          dataKey="users" 
          stroke="#FFD700" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorUsers)" 
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

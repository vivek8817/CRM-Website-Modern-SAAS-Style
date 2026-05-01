import React from 'react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  PieChart,
  Pie,
  
  Legend,
  Line,
  Cell,
} from "recharts";

const ROLE_DATA = [
  { name: 'Engineers', value: 450 },
  { name: 'Sales Reps', value: 320 },
  { name: 'Designers', value: 150 },
  { name: 'Managers', value: 180 },
  { name: 'Other', value: 148 },
];

const COLORS = ['#111111', '#c5f82a', '#e5e7eb', '#9ca3af', '#4b5563'];


const PieGraph = () => {
  return (
    <div className="h-[200px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ROLE_DATA}
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {ROLE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#111', fontWeight: 500 }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-gray-900">1.2k</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider mt-0.5">Total</span>
              </div>
            </div>
  )
}

export default PieGraph
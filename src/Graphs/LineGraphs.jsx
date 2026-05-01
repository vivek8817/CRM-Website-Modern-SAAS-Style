import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
} from "recharts";

const ATTENDANCE_DATA = [
  { date: "Mon", present: 85, remote: 45, leave: 5 },
  { date: "Tue", present: 88, remote: 42, leave: 4 },
  { date: "Wed", present: 82, remote: 48, leave: 6 },
  { date: "Thu", present: 89, remote: 40, leave: 3 },
  { date: "Fri", present: 75, remote: 55, leave: 8 },
  { date: "Sat", present: 10, remote: 5, leave: 2 },
  { date: "Sun", present: 5, remote: 2, leave: 1 },
];

const LineGraphs = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={ATTENDANCE_DATA}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#f3f4f6"
        />
        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "#9ca3af" }}
          dy={10}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "#9ca3af" }}
          dx={-10}
        />
        <Tooltip
          contentStyle={{
            borderRadius: "12px",
            border: "none",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
          }}
          itemStyle={{ color: "#111", fontWeight: 500 }}
          cursor={{ stroke: "#f3f4f6", strokeWidth: 2, strokeDasharray: "4 4" }}
        />
        <Line
          type="monotone"
          dataKey="present"
          stroke="#111"
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: "#111", stroke: "#fff", strokeWidth: 2 }}
        />
        <Line
          type="monotone"
          dataKey="remote"
          stroke="#c5f82a"
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: "#c5f82a", stroke: "#111", strokeWidth: 2 }}
        />
        <Line
          type="monotone"
          dataKey="leave"
          stroke="#d1d5db"
          strokeWidth={2}
          strokeDasharray="4 4"
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineGraphs;

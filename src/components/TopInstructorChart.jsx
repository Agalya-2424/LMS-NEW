import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jane Doe", value: 69 },
  { name: "Linda Davis", value: 88 },
  { name: "Susan Hall", value: 65 },
  { name: "Thomas", value: 50 },
  { name: "Elizabeth", value: 48 },
  { name: "Robert", value: 32 },
];

const COLORS = ["#8B5CF6", "#F59E0B", "#10B981", "#3B82F6", "#EC4899", "#F43F5E"];

export default function TopInstructorChart() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-4">Top Selling Instructor</h2>
      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={80} label />
            {data.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
            <Tooltip />
            <Legend layout="vertical" verticalAlign="middle" align="right" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

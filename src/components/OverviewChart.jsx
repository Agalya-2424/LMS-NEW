import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from "recharts";

const data = [
  { name: "Sat", Courses: 40, Enroll: 24, Users: 24 },
  { name: "Sun", Courses: 30, Enroll: 13, Users: 22 },
  { name: "Mon", Courses: 20, Enroll: 98, Users: 22 },
  { name: "Tue", Courses: 27, Enroll: 39, Users: 20 },
  { name: "Wed", Courses: 18, Enroll: 48, Users: 21 },
  { name: "Thu", Courses: 23, Enroll: 38, Users: 25 },
  { name: "Fri", Courses: 34, Enroll: 43, Users: 26 },
];

export default function OverviewChart() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Overview</h2>
        <div className="text-sm text-gray-500">Last 7 Days</div>
      </div>

      <div style={{ width: "100%", height: 220 }} className="mt-4">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Courses" />
            <Bar dataKey="Enroll" />
            <Bar dataKey="Users" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

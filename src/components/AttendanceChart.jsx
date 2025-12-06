import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import API from "../api";

export default function AttendanceChart({ isStaff = false }) {
  const [data, setData] = useState([
    { day: "Mon", attendance: 90 },
    { day: "Tue", attendance: 95 },
    { day: "Wed", attendance: 92 },
    { day: "Thu", attendance: 97 },
    { day: "Fri", attendance: 88 },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {   
        setLoading(true);
        const endpoint = isStaff ? "staff/attendance-data/" : "student/attendance-data/";
        const response = await API.get(endpoint);
        if (response.data && response.data.length > 0) {
          setData(response.data);
        }
      } catch (error) {
        console.error("Error fetching attendance data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isStaff]);

  if (loading) {
    return (
      <div className="bg-white p-5 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-4">Weekly Attendance</h3>
        <div className="h-64 bg-gray-100 animate-pulse rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="text-lg font-semibold mb-4">Weekly Attendance</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="attendance" fill="#4f46e5" radius={[6,6,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

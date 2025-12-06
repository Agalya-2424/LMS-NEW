import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import API from "../api";

export default function CourseProgressChart() {
  const [data, setData] = useState([
    { name: "HTML", progress: 85 },
    { name: "CSS", progress: 75 },
    { name: "JS", progress: 60 },
    { name: "React", progress: 45 },
    { name: "Node.js", progress: 30 },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await API.get("student/progress-data/");
        if (response.data && response.data.length > 0) {
          setData(response.data);
        }
      } catch (error) {
        console.error("Error fetching progress data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="bg-white p-5 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-4">Course Progress</h3>
        <div className="h-64 bg-gray-100 animate-pulse rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="text-lg font-semibold mb-4">Course Progress</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="progress" fill="#4f46e5" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

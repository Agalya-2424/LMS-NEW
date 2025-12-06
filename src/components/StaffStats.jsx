import React, { useEffect, useState } from "react";
import { Users, CalendarCheck2, Trophy, Clock } from "lucide-react";
import API from "../api";

export default function StaffStats() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    attendanceRate: 0,
    tasksCompleted: 0,
    avgWorkingHours: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await API.get("staff/dashboard-stats/");
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching staff stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statsData = [
    { 
      title: "Total Students", 
      value: stats.totalStudents.toString(), 
      icon: <Users className="text-indigo-600" />, 
      change: "+12%" 
    },
    { 
      title: "Attendance Rate", 
      value: `${stats.attendanceRate}%`, 
      icon: <CalendarCheck2 className="text-green-500" />, 
      change: "+2%" 
    },
    { 
      title: "Tasks Completed", 
      value: stats.tasksCompleted.toString(), 
      icon: <Trophy className="text-yellow-500" />, 
      change: "+8%" 
    },
    { 
      title: "Avg Working Hours", 
      value: `${stats.avgWorkingHours} hrs`, 
      icon: <Clock className="text-pink-500" />, 
      change: "-3%" 
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-5 rounded-2xl shadow animate-pulse">
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((item, index) => (
        <div
          key={index}
          className="bg-white p-5 rounded-2xl shadow hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-medium">{item.title}</h3>
              <p className="text-2xl font-semibold mt-1">{item.value}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-full">{item.icon}</div>
          </div>
          <p className="text-xs text-green-500 mt-2">{item.change}</p>
        </div>
      ))}
    </div>
  );
}

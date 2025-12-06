import React, { useEffect, useState } from "react";
import { BookOpen, CalendarCheck2, Award, Clock } from "lucide-react";
import API from "../api";

export default function StudentStats() {
  const [stats, setStats] = useState({
    coursesEnrolled: 0,
    attendanceRate: 0,
    averageGrade: "N/A",
    studyHours: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await API.get("student/dashboard-stats/");
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching student stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statsData = [
    { 
      title: "Courses Enrolled", 
      value: stats.coursesEnrolled.toString(), 
      icon: <BookOpen className="text-indigo-600" />, 
      change: "+1 this month" 
    },
    { 
      title: "Attendance Rate", 
      value: `${stats.attendanceRate}%`, 
      icon: <CalendarCheck2 className="text-green-500" />, 
      change: "+2%" 
    },
    { 
      title: "Average Grade", 
      value: stats.averageGrade, 
      icon: <Award className="text-yellow-500" />, 
      change: "+5%" 
    },
    { 
      title: "Study Hours", 
      value: `${stats.studyHours} hrs`, 
      icon: <Clock className="text-pink-500" />, 
      change: "+4 hrs" 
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

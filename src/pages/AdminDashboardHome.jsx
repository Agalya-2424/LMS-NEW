import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, PieChart, Pie, Cell } from "recharts";
import { BookOpen, Users, GraduationCap, TrendingUp, DollarSign, Award } from "lucide-react";
import API from "../api";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

export default function AdminDashboardHome() {
const [stats, setStats] = useState({
  totalCourses: 0,
  totalStudents: 0,
  totalStaff: 0,
  totalEnrollments: 0,
});

const [weeklyData, setWeeklyData] = useState([]);
const [courseDistribution, setCourseDistribution] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [courseData, setCourseData] = useState([]);

  // Chart data for weekly activity
  // const weeklyData = [
  //   { name: "Mon", courses: 12, enrollments: 45, students: 38 },
  //   { name: "Tue", courses: 19, enrollments: 52, students: 42 },
  //   { name: "Wed", courses: 15, enrollments: 48, students: 35 },
  //   { name: "Thu", courses: 18, enrollments: 61, students: 44 },
  //   { name: "Fri", courses: 25, enrollments: 73, students: 58 },
  //   { name: "Sat", courses: 22, enrollments: 68, students: 51 },
  //   { name: "Sun", enrollments: 55, students: 46 },
  // ];

  // // Course distribution data
  // const courseDistribution = [
  //   { name: "Technology", value: 35 },
  //   { name: "Business", value: 25 },
  //   { name: "Design", value: 20 },
  //   { name: "Other", value: 20 },
  // ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, enrollmentsRes] = await Promise.all([
          API.get("dashboard-stats/"),
          API.get("enrollments/").catch(() => ({ data: [] })),
        ]);

        setStats(statsRes.data);
        // Weekly Activity from backend
if (statsRes.data.weekly_activity) {
  setWeeklyData(
    statsRes.data.weekly_activity.map(item => ({
      name: item.day,
      enrollments: item.enrollments,
      students: item.students
    }))
  );
}

// Course Distribution from backend
if (statsRes.data.course_distribution) {
  setCourseDistribution(statsRes.data.course_distribution);
}

        
        // Get recent enrollments
        if (enrollmentsRes.data && Array.isArray(enrollmentsRes.data)) {
          const recent = enrollmentsRes.data.slice(0, 5);
          setRecentEnrollments(recent);
        }

        // Fetch courses for distribution
        const coursesRes = await API.get("courses/").catch(() => ({ data: [] }));
        if (coursesRes.data && Array.isArray(coursesRes.data)) {
          setCourseData(coursesRes.data);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    {
      title: "Total Courses",
      value: stats.totalCourses,
      icon: <BookOpen className="text-blue-600" size={24} />,
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      change: "+12%",
    },
    {
      title: "Total Students",
      value: stats.totalStudents,
      icon: <Users className="text-green-600" size={24} />,
      bgColor: "bg-green-50",
      textColor: "text-green-600",
      change: "+8%",
    },
    {
      title: "Total Staff",
      value: stats.totalStaff,
      icon: <GraduationCap className="text-purple-600" size={24} />,
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      change: "+5%",
    },
    {
      title: "Total Enrollments",
      value: stats.totalEnrollments,
      icon: <TrendingUp className="text-orange-600" size={24} />,
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
      change: "+15%",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="admin" />
        <div className="flex-1 flex flex-col md:ml-64">
          <Navbar2 />
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow animate-pulse">
                  <div className="h-20 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar role="admin" />
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Navbar */}
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Overview and analytics of your LMS platform</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                    <p className="text-xs text-green-500 mt-2">{stat.change} from last month</p>
                  </div>
                  <div className={`${stat.bgColor} p-4 rounded-full`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Activity Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Weekly Activity</h2>
                <span className="text-sm text-gray-500">Last 7 days</span>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="enrollments" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="students" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Course Distribution Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Course Distribution</h2>
                <span className="text-sm text-gray-500">By category</span>
              </div>
              <ResponsiveContainer width="100%" height={320} >
                <PieChart>
                  <Pie
                    data={courseDistribution}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {courseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

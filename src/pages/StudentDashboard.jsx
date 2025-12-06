import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import StudentStats from "../components/StudentStats";
import CourseProgressChart from "../components/CourseProgressChart";
import AttendanceChart from "../components/AttendanceChart";
import UpcomingAssignments from "../components/UpcomingAssignments";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { BookOpen, Calendar, Award, Clock, TrendingUp, Target, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import API from "../api";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const [enrollments, setEnrollments] = useState([]);
  const [recentCourses, setRecentCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch user info and enrollments
        const [userRes, enrollmentsRes, assignmentsRes] = await Promise.all([
          API.get("user/role/").catch(() => ({ data: {} })),
          API.get("enrollments/").catch(() => ({ data: [] })),
          API.get("student/assignments/").catch(() => ({ data: [] })),
        ]);

        const user = userRes.data || {};
        const allEnrollments = Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : [];
        
        // Filter enrollments for current user
        const myEnrollments = allEnrollments.filter((e) => {
          const studentEmail = e.student?.email || "";
          return studentEmail.toLowerCase() === (user.email || "").toLowerCase();
        }).slice(0, 5);
        
        setEnrollments(myEnrollments);
        setRecentCourses(myEnrollments.map((e) => e.course || e.course_title));
      } catch (error) {
        console.error("Error fetching student data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Learning progress over time
  const progressData = [
    { week: "Week 1", progress: 25 },
    { week: "Week 2", progress: 35 },
    { week: "Week 3", progress: 50 },
    { week: "Week 4", progress: 65 },
    { week: "Week 5", progress: 75 },
    { week: "Week 6", progress: 85 },
  ];

  // Achievement data
  const achievements = [
    { title: "First Course Completed", icon: <Award className="text-yellow-500" />, earned: true },
    { title: "5 Assignments Done", icon: <CheckCircle className="text-green-500" />, earned: true },
    { title: "Perfect Attendance", icon: <Calendar className="text-blue-500" />, earned: false },
    { title: "Top Performer", icon: <TrendingUp className="text-purple-500" />, earned: false },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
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
        <Sidebar role="student" />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Navbar */}
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <h1 className="text-3xl font-bold mb-2">Welcome Back! 👋</h1>
            <p className="text-indigo-100">Track your learning progress, attendance, and assignments</p>
          </div>

          {/* Stats Section */}
          <StudentStats />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CourseProgressChart />
            <AttendanceChart isStaff={false} />
          </div>

          {/* Learning Progress & Enrolled Courses */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Learning Progress Over Time */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Learning Progress</h2>
                <TrendingUp className="text-indigo-600" size={20} />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={progressData}>
                  <defs>
                    <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#818cf8" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area
                    type="monotone"
                    dataKey="progress"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    fill="url(#colorProgress)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* My Courses */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">My Courses</h2>
                <BookOpen className="text-indigo-600" size={20} />
              </div>
              {enrollments.length > 0 ? (
                <div className="space-y-3">
                  {enrollments.map((enrollment, index) => (
                    <motion.div
                      key={enrollment.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition border border-indigo-100"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-md">
                          <BookOpen className="text-white" size={20} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {enrollment.course_title || enrollment.course?.title || "Course"}
                          </p>
                          <p className="text-xs text-gray-500">
                            Enrolled: {new Date(enrollment.enrolled_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700 transition shadow-md">
                        Continue
                      </button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="text-indigo-600" size={32} />
                  </div>
                  <p className="text-gray-600 font-medium mb-2">No enrolled courses yet</p>
                  <p className="text-gray-400 text-sm mb-4">Start your learning journey today!</p>
                  <Link to="/Course" className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-md font-medium">
                    Browse Courses
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Assignments Section */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Upcoming Assignments</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            <UpcomingAssignments />
          </div>

          {/* Achievements & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Achievements */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Achievements</h2>
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      achievement.earned
                        ? "border-green-200 bg-green-50"
                        : "border-gray-200 bg-gray-50 opacity-60"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {achievement.icon}
                      {achievement.earned && (
                        <CheckCircle className="text-green-500" size={16} />
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-800">{achievement.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition text-left flex items-center gap-3">
                  <BookOpen size={20} />
                  Browse Courses
                </button>
                <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition text-left flex items-center gap-3">
                  <Target size={20} />
                  View Assignments
                </button>
                <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition text-left flex items-center gap-3">
                  <Award size={20} />
                  My Certificates
                </button>
                <button className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition text-left flex items-center gap-3">
                  <Calendar size={20} />
                  View Schedule
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards - Moved to top after header */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-lg text-white hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Courses Enrolled</p>
                  <p className="text-3xl font-bold mt-2">{enrollments.length}</p>
                </div>
                <BookOpen size={32} className="text-blue-200" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg text-white hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Assignments Done</p>
                  <p className="text-3xl font-bold mt-2">12</p>
                </div>
                <CheckCircle size={32} className="text-green-200" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Study Streak</p>
                  <p className="text-3xl font-bold mt-2">7 Days</p>
                </div>
                <TrendingUp size={32} className="text-purple-200" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl shadow-lg text-white hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Upcoming</p>
                  <p className="text-3xl font-bold mt-2">3</p>
                </div>
                <AlertCircle size={32} className="text-orange-200" />
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}

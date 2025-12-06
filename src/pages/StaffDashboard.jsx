import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import StaffStats from "../components/StaffStats";
import AttendanceChart from "../components/AttendanceChart";
import PerformanceChart from "../components/PerformanceChart";
import TaskTable from "../components/TaskTable";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { Calendar, Clock, CheckCircle, AlertCircle, BookOpen, Users } from "lucide-react";
import API from "../api";

export default function StaffDashboard() {
  const [tasks, setTasks] = useState([]);
  const [recentStudents, setRecentStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch recent students (using Django Users, not Student model)
        const usersRes = await API.get("users/").catch(() => ({ data: [] }));
        if (usersRes.data && Array.isArray(usersRes.data)) {
          // Filter only students (role === "student")
          const studentUsers = usersRes.data
            .filter(user => user.role === "student")
            .slice(0, 5)
            .map(user => ({
              id: user.id,
              name: user.username,
              email: user.email || "-"
            }));
          setRecentStudents(studentUsers);
        }

        // Fetch assignments as tasks
        const assignmentsRes = await API.get("assignments/").catch(() => ({ data: [] }));
        if (assignmentsRes.data && Array.isArray(assignmentsRes.data)) {
          setTasks(assignmentsRes.data);
        }
      } catch (error) {
        console.error("Error fetching staff data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Performance over time data
  const performanceData = [
    { week: "Week 1", completed: 12, pending: 8 },
    { week: "Week 2", completed: 15, pending: 5 },
    { week: "Week 3", completed: 18, pending: 3 },
    { week: "Week 4", completed: 20, pending: 2 },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="staff" />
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
        <Sidebar role="staff" />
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
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Staff Dashboard</h1>
            <p className="text-gray-600 mt-1">Track your daily tasks, performance, and attendance records</p>
          </div>

          {/* Stats Section */}
          <StaffStats />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AttendanceChart isStaff={true} />
            <PerformanceChart />
          </div>

          {/* Performance Over Time & Recent Students */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Over Time */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Performance Over Time</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={3} dot />
                  <Line type="monotone" dataKey="pending" stroke="#ef4444" strokeWidth={3} dot />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Students */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Recent Students</h2>
                <Users className="text-gray-400" size={20} />
              </div>
              {recentStudents.length > 0 ? (
                <div className="space-y-3">
                  {recentStudents.map((student) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-semibold">
                            {student.name?.charAt(0).toUpperCase() || "S"}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{student.name}</p>
                          <p className="text-xs text-gray-500">{student.email}</p>
                        </div>
                      </div>
                      <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">Active</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No students found</p>
              )}
            </div>
          </div>

          {/* Task Table */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Task Overview</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            <TaskTable />
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-md text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Today's Schedule</p>
                  <p className="text-2xl font-bold mt-2">4 Classes</p>
                </div>
                <Calendar size={32} className="text-blue-200" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-md text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Tasks Completed</p>
                  <p className="text-2xl font-bold mt-2">
                    {tasks.filter((t) => t.is_completed).length}
                  </p>
                </div>
                <CheckCircle size={32} className="text-green-200" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl shadow-md text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Pending Tasks</p>
                  <p className="text-2xl font-bold mt-2">
                    {tasks.filter((t) => !t.is_completed).length}
                  </p>
                </div>
                <AlertCircle size={32} className="text-orange-200" />
              </div>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Deadlines</h2>
            {tasks.filter((t) => !t.is_completed).length > 0 ? (
              <div className="space-y-3">
                {tasks
                  .filter((t) => !t.is_completed)
                  .slice(0, 5)
                  .map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                    >
                      <div className="flex items-center gap-4">
                        <Clock className="text-orange-500" size={20} />
                        <div>
                          <p className="font-medium text-gray-800">{task.title}</p>
                          <p className="text-xs text-gray-500">
                            {task.course_title || task.course?.title || "Course"} • Due:{" "}
                            {new Date(task.due_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                        Pending
                      </span>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No pending deadlines</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}


import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, RefreshCw, Play, Award, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function StudentCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [userRes, enrollmentsRes] = await Promise.all([
          API.get("user/role/").catch(() => ({ data: null })),
          API.get("enrollments/"),
        ]);

        const currentUser = userRes.data;
        setUser(currentUser);

        const allEnrollments = Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : [];
        if (currentUser?.email) {
          const filtered = allEnrollments.filter((enrollment) => {
            const studentEmail =
              enrollment.student?.email ||
              enrollment.student_email ||
              enrollment.student_name ||
              "";
            return studentEmail.toLowerCase() === currentUser.email.toLowerCase();
          });
          setEnrollments(filtered);
        } else {
          setEnrollments(allEnrollments.slice(0, 5));
        }
        setError("");
      } catch (err) {
        console.error("Failed to load courses:", err);
        setError("Unable to load your courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = useMemo(() => {
    const total = enrollments.length;
    const active = enrollments.filter((enrollment) => enrollment.progress < 100).length;
    const completed = enrollments.filter((enrollment) => enrollment.progress >= 100).length;
    return { total, active, completed };
  }, [enrollments]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar role="student" />
      </div>

      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        <main className="p-6 space-y-6">
          <header className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                  <BookOpen size={32} /> My Courses
                </h1>
                <p className="text-indigo-100 mt-1">
                  Track your enrolled courses, progress, and learning journey.
                </p>
              </div>
              <div className="text-sm text-indigo-100 mt-2 md:mt-0">
                Signed in as <span className="font-semibold text-white">{user?.email || "Student"}</span>
              </div>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <StatCard
                title="Total Courses"
                value={stats.total}
                color="bg-gradient-to-br from-indigo-500 to-indigo-600"
                icon={<BookOpen className="text-white" size={24} />}
                textColor="text-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <StatCard
                title="Active"
                value={stats.active}
                color="bg-gradient-to-br from-emerald-500 to-emerald-600"
                icon={<RefreshCw className="text-white" size={24} />}
                textColor="text-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <StatCard
                title="Completed"
                value={stats.completed}
                color="bg-gradient-to-br from-purple-500 to-purple-600"
                icon={<GraduationCap className="text-white" size={24} />}
                textColor="text-white"
              />
            </motion.div>
          </section>

          {loading ? (
            <div className="bg-white p-6 rounded-2xl shadow animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
              <div className="space-y-3">
                <div className="h-16 bg-gray-200 rounded" />
                <div className="h-16 bg-gray-200 rounded" />
                <div className="h-16 bg-gray-200 rounded" />
              </div>
            </div>
          ) : error ? (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>
          ) : (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {enrollments.length ? (
                enrollments.map((enrollment, index) => {
                  const progress = Math.min(enrollment.progress || 0, 100);
                  const isCompleted = progress >= 100;
                  
                  return (
                    <motion.div
                      key={enrollment.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className={`bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-4 border-2 transition-all ${
                        isCompleted 
                          ? "border-emerald-200 hover:border-emerald-300" 
                          : "border-indigo-100 hover:border-indigo-200"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              isCompleted 
                                ? "bg-gradient-to-br from-emerald-500 to-emerald-600" 
                                : "bg-gradient-to-br from-indigo-500 to-purple-500"
                            }`}>
                              {isCompleted ? (
                                <Award className="text-white" size={24} />
                              ) : (
                                <BookOpen className="text-white" size={24} />
                              )}
                            </div>
                            <div>
                              <h2 className="text-lg font-bold text-gray-800">
                                {enrollment.course_title || enrollment.course?.title || "Untitled course"}
                              </h2>
                              <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                                <Clock size={12} />
                                Enrolled: {enrollment.enrolled_at
                                  ? new Date(enrollment.enrolled_at).toLocaleDateString()
                                  : "N/A"}
                              </p>
                            </div>
                          </div>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          isCompleted
                            ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                            : "bg-indigo-100 text-indigo-700 border border-indigo-200"
                        }`}>
                          {isCompleted ? "Completed" : "In Progress"}
                        </span>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-gray-700">Progress</p>
                          <p className="text-sm font-bold text-indigo-600">{progress}%</p>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className={`h-full rounded-full ${
                              isCompleted
                                ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
                                : "bg-gradient-to-r from-indigo-500 to-purple-500"
                            }`}
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <button className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2 text-sm font-medium shadow-md">
                          <Play size={16} />
                          Continue Learning
                        </button>
                        {isCompleted && (
                          <button className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition flex items-center justify-center gap-2 text-sm font-medium">
                            <Award size={16} />
                            Certificate
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="col-span-full text-center py-16 bg-white rounded-2xl shadow border-2 border-dashed border-gray-200">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="text-indigo-600" size={40} />
                  </div>
                  <p className="text-gray-600 font-medium text-lg mb-2">No enrollments found</p>
                  <p className="text-gray-400 text-sm mb-4">Start your learning journey by enrolling in courses</p>
                  <Link to="/Course" className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-md font-medium">
                    Browse Courses
                  </Link>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, color, icon, textColor = "text-gray-900" }) {
  return (
    <div className={`${color} rounded-2xl shadow-lg p-6 flex items-center justify-between text-white hover:shadow-xl transition`}>
      <div>
        <p className="text-sm text-white/80 font-medium">{title}</p>
        <p className={`text-3xl font-bold mt-2 ${textColor}`}>{value}</p>
      </div>
      <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">{icon}</div>
    </div>
  );
}















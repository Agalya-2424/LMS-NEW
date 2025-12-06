import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { BookOpen, Layers, Users, DollarSign } from "lucide-react";

export default function StaffCourses() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [coursesRes, enrollmentsRes] = await Promise.all([
          API.get("courses/"),
          API.get("enrollments/"),
        ]);

        setCourses(Array.isArray(coursesRes.data) ? coursesRes.data : []);
        setEnrollments(Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : []);
        setError("");
      } catch (err) {
        console.error("Failed to load courses:", err);
        setError("Unable to load courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const courseStats = useMemo(() => {
    const total = courses.length;
    const totalEnrollments = enrollments.length;
    const categoryCounts = courses.reduce((acc, course) => {
      const categoryName = course.category?.name || "General";
      acc[categoryName] = (acc[categoryName] || 0) + 1;
      return acc;
    }, {});

    const topCategory = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0];

    const enrollmentsByCourse = enrollments.reduce((acc, enrollment) => {
      const title = enrollment.course_title;
      if (!title) return acc;
      acc[title] = (acc[title] || 0) + 1;
      return acc;
    }, {});

    return {
      totalCourses: total,
      totalEnrollments,
      topCategory: topCategory ? topCategory[0] : "N/A",
      enrollmentsByCourse,
    };
  }, [courses, enrollments]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar role="staff" />
      </div>

      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        <main className="p-6 space-y-6">
          <header>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <BookOpen className="text-purple-600" /> Courses Management
            </h1>
            <p className="text-gray-600 mt-1">
              Track live courses, categories, and student enrollments.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard
              title="Total Courses"
              value={courseStats.totalCourses}
              icon={<Layers className="text-purple-600" size={22} />}
              color="bg-purple-50"
            />
            <StatCard
              title="Active Enrollments"
              value={courseStats.totalEnrollments}
              icon={<Users className="text-blue-600" size={22} />}
              color="bg-blue-50"
            />
            <StatCard
              title="Top Category"
              value={courseStats.topCategory}
              icon={<DollarSign className="text-emerald-600" size={22} />}
              color="bg-emerald-50"
            />
          </section>

          {loading ? (
            <div className="bg-white p-6 rounded-2xl shadow animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-4" />
              <div className="h-16 bg-gray-200 rounded mb-2" />
              <div className="h-16 bg-gray-200 rounded mb-2" />
              <div className="h-16 bg-gray-200 rounded" />
            </div>
          ) : error ? (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>
          ) : (
            <section className="bg-white rounded-2xl shadow overflow-hidden">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100 text-gray-600 uppercase tracking-wide">
                  <tr>
                    <th className="px-4 py-3 text-left">Course</th>
                    <th className="px-4 py-3 text-left">Category</th>
                    <th className="px-4 py-3 text-left">Duration</th>
                    <th className="px-4 py-3 text-left">Enrolled</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.length ? (
                    courses.map((course) => {
                      const enrollCount = courseStats.enrollmentsByCourse[course.title] || 0;
                      return (
                        <tr key={course.id} className="border-t border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">{course.title}</td>
                          <td className="px-4 py-3 text-gray-600">
                            {course.category?.name || "Uncategorized"}
                          </td>
                          <td className="px-4 py-3 text-gray-500">{course.duration}</td>
                          <td className="px-4 py-3 text-gray-900 font-semibold">{enrollCount}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                        No courses available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
      </div>
      <div className={`${color} p-3 rounded-full`}>{icon}</div>
    </div>
  );
}























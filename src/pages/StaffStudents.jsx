import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { Users, GraduationCap, Search, RefreshCw } from "lucide-react";

export default function StaffStudents() {
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [studentsRes, enrollmentsRes] = await Promise.all([
          API.get("students/"),
          API.get("enrollments/"),
        ]);

        setStudents(Array.isArray(studentsRes.data) ? studentsRes.data : []);
        setEnrollments(Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : []);
        setError("");
      } catch (err) {
        console.error("Failed to fetch students:", err);
        setError("Unable to load students. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = useMemo(() => {
    const total = students.length;
    const enrollmentsByStudent = enrollments.reduce((acc, enrollment) => {
      const id = enrollment.student?.id;
      if (!id) return acc;
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {});
    const averageEnrollments = total
      ? (
          Object.values(enrollmentsByStudent).reduce((sum, count) => sum + count, 0) /
          total
        ).toFixed(1)
      : 0;

    return {
      totalStudents: total,
      activeEnrollments: enrollments.length,
      averageCourses: averageEnrollments,
    };
  }, [students, enrollments]);

  const filteredStudents = useMemo(() => {
    const term = search.toLowerCase();
    return students
      .map((student) => {
        const studentEnrollments = enrollments.filter(
          (enrollment) => enrollment.student?.id === student.id
        );

        return {
          ...student,
          courses: studentEnrollments.map((enr) => enr.course_title),
        };
      })
      .filter(
        (student) =>
          student.name.toLowerCase().includes(term) ||
          student.email.toLowerCase().includes(term)
      );
  }, [students, enrollments, search]);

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
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <Users className="text-blue-600" /> Students Overview
              </h1>
              <p className="text-gray-600 mt-1">
                Review student roster, active enrollments, and assigned courses.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search students..."
                  className="pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                />
              </div>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard
              title="Total Students"
              value={stats.totalStudents}
              icon={<Users className="text-blue-600" size={22} />}
              color="bg-blue-50"
            />
            <StatCard
              title="Active Enrollments"
              value={stats.activeEnrollments}
              icon={<GraduationCap className="text-purple-600" size={22} />}
              color="bg-purple-50"
            />
            <StatCard
              title="Avg Courses / Student"
              value={stats.averageCourses}
              icon={<RefreshCw className="text-emerald-600" size={22} />}
              color="bg-emerald-50"
            />
          </section>

          {loading ? (
            <div className="bg-white p-6 rounded-2xl shadow animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-4" />
              <div className="h-12 bg-gray-200 rounded mb-2" />
              <div className="h-12 bg-gray-200 rounded mb-2" />
              <div className="h-12 bg-gray-200 rounded" />
            </div>
          ) : error ? (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>
          ) : (
            <section className="bg-white rounded-2xl shadow overflow-hidden">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100 text-gray-600 uppercase tracking-wide">
                  <tr>
                    <th className="px-4 py-3 text-left">Student</th>
                    <th className="px-4 py-3 text-left">Email</th>
                    <th className="px-4 py-3 text-left">Courses</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{student.name}</td>
                        <td className="px-4 py-3 text-gray-600">{student.email}</td>
                        <td className="px-4 py-3 text-gray-600">
                          {student.courses.length ? (
                            <div className="flex flex-wrap gap-2">
                              {student.courses.slice(0, 3).map((course, idx) => (
                                <span
                                  key={`${student.id}-${course}-${idx}`}
                                  className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs"
                                >
                                  {course}
                                </span>
                              ))}
                              {student.courses.length > 3 && (
                                <span className="text-xs text-gray-500">
                                  +{student.courses.length - 3} more
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">No courses yet</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                            View Profile
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                        No students match your search.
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























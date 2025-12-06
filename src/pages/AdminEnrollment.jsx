import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { format } from "date-fns";

export default function AdminEnrollment() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);
        const { data } = await API.get("enrollments/");
        setEnrollments(Array.isArray(data) ? data : []);
        setError("");
      } catch (err) {
        console.error("Error fetching enrollments:", err);
        setError("Unable to load enrollments. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar role="admin" />
      </div>

      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        <main className="p-6 space-y-6">
          <header>
            <h1 className="text-3xl font-bold text-gray-800">Student Enrollments</h1>
            <p className="text-gray-600 mt-1">
              Monitor course enrollment activity and payment status.
            </p>
          </header>

          {loading && <p className="text-gray-500">Loading enrollments…</p>}
          {error && <p className="text-red-600">{error}</p>}

          {!loading && !error && (
            <div className="bg-white shadow-md rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 text-gray-600 uppercase tracking-wide">
                  <tr>
                    <th className="px-4 py-3 text-left">Student</th>
                    <th className="px-4 py-3 text-left">Course</th>
                    <th className="px-4 py-3 text-left">Date Enrolled</th>
                    <th className="px-4 py-3 text-left">Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.length ? (
                    enrollments.map((enrollment) => (
                      <tr key={enrollment.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3">
                          {enrollment.student?.name ||
                            enrollment.student_name ||
                            "Unknown"}
                        </td>
                        <td className="px-4 py-3">
                          {enrollment.course?.title ||
                            enrollment.course_title ||
                            "Untitled course"}
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {enrollment.enrolled_at
                            ? format(new Date(enrollment.enrolled_at), "dd MMM yyyy, p")
                            : enrollment.date_enrolled
                            ? format(new Date(enrollment.date_enrolled), "dd MMM yyyy, p")
                            : "—"}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              (enrollment.payment_status || "").toLowerCase() === "paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {enrollment.payment_status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                        No enrollments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

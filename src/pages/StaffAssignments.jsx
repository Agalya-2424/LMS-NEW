import React, { useEffect, useState } from "react";
import API from "../api"; // axios instance with token
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import { motion } from "framer-motion";
import { Plus, Trash2, FileText } from "lucide-react";

export default function StaffAssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [courseId, setCourseId] = useState("");

  useEffect(() => {
    fetchAssignments();
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await API.get("courses/");
      setCourses(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const fetchAssignments = async () => {
    try {
      const res = await API.get("staff/assignments/");
      setAssignments(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching assignments:", error);
      setLoading(false);
    }
  };

  const createAssignment = async () => {
    if (!title.trim() || !description.trim() || !dueDate) {
      return alert("Please fill all required fields");
    }

    try {
      const payload = {
        title,
        description,
        due_date: dueDate,
      };
      if (courseId) payload.course = parseInt(courseId);

      const res = await API.post("staff/assignments/", payload);
      setAssignments([res.data, ...assignments]);
      setTitle("");
      setDescription("");
      setDueDate("");
      setCourseId("");
      alert("Assignment created successfully!");
    } catch (error) {
      console.error("Error creating assignment:", error);
      alert("Failed to create assignment. Please try again.");
    }
  };

  const deleteAssignment = async (id) => {
    if (!window.confirm("Delete this assignment?")) return;

    try {
      await API.delete(`staff/assignments/${id}/`);
      setAssignments(assignments.filter((a) => a.id !== id));
      alert("Assignment deleted successfully!");
    } catch (error) {
      console.error("Error deleting assignment:", error);
      alert("Failed to delete assignment. Please try again.");
    }
  };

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
              📚 Assignments
            </h1>
            <p className="text-gray-600 mt-1">
              Create and manage assignments for your students.
            </p>
          </header>

          {/* Create Assignment Card */}
          <div className="bg-white p-6 rounded-2xl shadow-md mb-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center gap-2">
              <Plus size={20} /> Create Assignment
            </h2>

            <input
              type="text"
              placeholder="Assignment Title"
              className="w-full p-3 border rounded-lg mb-3 outline-none focus:ring focus:ring-indigo-300"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Description"
              className="w-full p-3 border rounded-lg mb-3 outline-none focus:ring focus:ring-indigo-300"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>

            <input
              type="date"
              placeholder="Due Date"
              className="w-full p-3 border rounded-lg mb-3 outline-none focus:ring focus:ring-indigo-300"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <select
              className="w-full p-3 border rounded-lg mb-3 outline-none focus:ring focus:ring-indigo-300"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
            >
              <option value="">Select Course (Optional)</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>

            <button
              onClick={createAssignment}
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Add Assignment
            </button>
          </div>

          {/* Assignments List */}
          {loading ? (
            <p className="text-gray-600 text-center">Loading...</p>
          ) : assignments.length === 0 ? (
            <p className="text-gray-600">No assignments found.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {assignments.map((a) => (
                <motion.div
                  key={a.id}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white p-5 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition"
                >
                  <div className="flex justify-between">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <FileText size={18} /> {a.title}
                    </h3>
                    <button
                      onClick={() => deleteAssignment(a.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <p className="text-gray-600 mt-2 line-clamp-3">
                    {a.description}
                  </p>

                  {a.due_date && (
                    <p className="text-sm text-gray-500 mt-2">
                      Due: {new Date(a.due_date).toLocaleDateString()}
                    </p>
                  )}

                  <p className="text-right text-xs text-gray-400 mt-3">
                    Created: {new Date(a.created_at).toLocaleString()}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

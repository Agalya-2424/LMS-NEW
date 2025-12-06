import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { BookOpen, Layers, Users, PlusCircle } from "lucide-react";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    category_id: "",
    image: null,
  });

  const [submitting, setSubmitting] = useState(false);

  // NEW STATES FOR EDITING
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coursesRes, categoriesRes, enrollmentsRes] = await Promise.all([
        API.get("courses/"),
        API.get("categories/"),
        API.get("enrollments/").catch(() => ({ data: [] })),
      ]);
      setCourses(Array.isArray(coursesRes.data) ? coursesRes.data : []);
      setCategories(Array.isArray(categoriesRes.data) ? categoriesRes.data : []);
      setEnrollments(Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : []);
      setError("");
    } catch (err) {
      console.error("Failed to load courses:", err);
      setError("Unable to load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(() => {
    const total = courses.length;
    const totalEnrollments = enrollments.length;
    const categoryCounts = courses.reduce((acc, course) => {
      const categoryName = course.category?.name || "General";
      acc[categoryName] = (acc[categoryName] || 0) + 1;
      return acc;
    }, {});
    const topCategory = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0];
    return {
      totalCourses: total,
      totalEnrollments,
      topCategory: topCategory ? topCategory[0] : "N/A",
    };
  }, [courses, enrollments]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // NEW: EDIT HANDLER – Auto Fill Form
  const handleEdit = (course) => {
    setError("");
    setSuccess("");
    setEditing(true);
    setEditingId(course.id);

    setForm({
      title: course.title,
      description: course.description,
      duration: course.duration,
      price: course.price,
      category_id: course.category?.id || "",
      image: null,
    });
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      duration: "",
      price: "",
      category_id: "",
      image: null,
    });
    setError("");
    setSuccess("");
  };

  // NEW: DELETE FUNCTION
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await API.delete(`courses/${id}/`);
      fetchData();
      setSuccess("Course deleted successfully.");
      setError("");
    } catch (err) {
      setError("Failed to delete course.");
      setSuccess("");
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    if (!form.title || !form.category_id) {
      setError("Title and category are required.");
      return;
    }
    try {
      setSubmitting(true);
      const payload = new FormData();
      payload.append("title", form.title);
      payload.append("description", form.description);
      payload.append("duration", form.duration);
      payload.append("price", form.price || "0");
      payload.append("category_id", form.category_id);
      if (form.image) {
        payload.append("image", form.image);
      }

      if (editing && editingId) {
        await API.put(`courses/${editingId}/`, payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setSuccess("Course updated successfully.");
      } else {
        await API.post("courses/", payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setSuccess("Course created successfully.");
      }

      handleCancelEdit();
      await fetchData();
      setError("");
    } catch (err) {
      console.error("Failed to create course:", err);
      setError("Unable to save course.");
      setSuccess("");
    } finally {
      setSubmitting(false);
    }
  };

  const enrollmentCounts = useMemo(() => {
    const counts = {};
    enrollments.forEach((en) => {
      const title = en.course_title || en.course?.title;
      if (title) {
        counts[title] = (counts[title] || 0) + 1;
      }
    });
    return counts;
  }, [enrollments]);

  const formatPrice = (value) => {
    if (!value && value !== 0) return "₹0";
    const number = Number(value);
    if (Number.isNaN(number)) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(number);
  };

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
          <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <BookOpen className="text-indigo-600" /> Course Management
              </h1>
              <p className="text-gray-600 mt-1">
                Review live courses, enrollment counts, and manage course offerings.
              </p>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Total Courses" value={stats.totalCourses} icon={<Layers size={20} />} />
            <StatCard title="Total Enrollments" value={stats.totalEnrollments} icon={<Users size={20} />} />
            <StatCard title="Top Category" value={stats.topCategory} icon={<BookOpen size={20} />} />
          </section>

          {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">{error}</div>}
          {success && <div className="p-4 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200">{success}</div>}

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow overflow-hidden">
              {loading ? (
                <div className="p-6 space-y-3 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-1/3" />
                  <div className="h-16 bg-gray-200 rounded" />
                  <div className="h-16 bg-gray-200 rounded" />
                  <div className="h-16 bg-gray-200 rounded" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-gray-100 text-gray-600 uppercase tracking-wide">
                      <tr>
                        {/* UPDATED: Added Actions column */}
                        <th className="px-4 py-3 text-left">Actions</th>
                        <th className="px-4 py-3 text-left">Course</th>
                        <th className="px-4 py-3 text-left">Category</th>
                        <th className="px-4 py-3 text-left">Duration</th>
                        <th className="px-4 py-3 text-left">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.length ? (
                        courses.map((course) => (
                          <tr key={course.id} className="border-t border-gray-100 hover:bg-gray-50">

                            {/* UPDATED: Action Buttons */}
                            <td className="px-4 py-3 flex gap-2">
                              <button
                                onClick={() => handleEdit(course)}
                                className="px-3 py-1 text-xs bg-blue-900 text-white rounded-lg"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(course.id)}
                                className="px-3 py-1 text-xs bg-blue-400 text-white rounded-lg"
                              >
                                Delete
                              </button>
                            </td>

                            <td className="px-4 py-3">
                              <p className="font-semibold text-gray-900">{course.title}</p>
                              <p className="text-xs text-gray-500">
                                Enrolled:{" "}
                                {enrollmentCounts[course.title] || 0}
                              </p>
                            </td>

                            <td className="px-4 py-3 text-gray-600">
                              {course.category?.name || "Uncategorized"}
                            </td>

                            <td className="px-4 py-3 text-gray-500">{course.duration}</td>

                            <td className="px-4 py-3 text-gray-900 font-semibold">
                              {formatPrice(course.price)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                            No courses available.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* FORM SECTION */}
            <form onSubmit={handleCreateCourse} className="bg-white rounded-2xl shadow p-6 space-y-4 border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <PlusCircle size={18} /> {editing ? "Edit Course" : "Add New Course"}
              </h2>

              <div>
                <label className="text-sm text-gray-600">Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Description</label>
                <textarea
                  name="description"
                  rows="3"
                  value={form.description}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600">Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Price</label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600">Category</label>
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">Course Image (optional)</label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="mt-1 w-full text-sm text-gray-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full inline-flex justify-center items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
                  disabled={submitting}
                >
                  {submitting
                    ? editing
                      ? "Updating..."
                      : "Creating..."
                    : editing
                    ? "Update Course"
                    : "Create Course"}
                </button>
                {editing && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="w-full inline-flex justify-center items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
                    disabled={submitting}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">{icon}</div>
    </div>
  );
}












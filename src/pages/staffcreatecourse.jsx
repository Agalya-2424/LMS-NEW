import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { BookOpen, PlusCircle } from "lucide-react";

export default function StaffCourses() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    category_id: "",
    image: null,
  });

  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [coursesRes, categoriesRes] = await Promise.all([
        API.get("courses/"),
        API.get("categories/"),
      ]);

      setCourses(coursesRes.data);
      setCategories(categoriesRes.data);
      setError("");
    } catch (err) {
      console.error("Failed to load courses:", err);
      setError("Unable to load data.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleEdit = (course) => {
    setEditing(true);
    setEditingId(course.id);
    setForm({
      title: course.title,
      description: course.description,
      duration: course.duration,
      price: course.price,
      category_id: course.category?.id,
      image: null,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await API.delete(`courses/${id}/`);
      fetchData();
    } catch (err) {
      setError("Failed to delete course.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.category_id) {
      setError("Title & Category required.");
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

      if (form.image) payload.append("image", form.image);

      if (editing) {
        await API.put(`courses/${editingId}/`, payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await API.post("courses/", payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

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
      fetchData();
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to save course.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* STAFF SIDEBAR */}
      <div className="hidden md:block w-64 fixed h-full bg-white shadow-lg">
        <Sidebar role="staff" />
      </div>

      {/* MAIN AREA */}
      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 bg-white shadow-sm z-50">
          <Navbar2 />
        </div>

        <main className="p-6 space-y-6">
          <header>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <BookOpen className="text-indigo-600" />
              Manage My Courses
            </h1>
            <p className="text-gray-600 mt-1">
              Staff can create, edit & manage their own courses.
            </p>
          </header>

          {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>}

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Courses List */}
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl shadow">
              <h2 className="text-xl font-semibold mb-3">My Courses</h2>

              {loading ? (
                <p className="text-gray-500">Loading...</p>
              ) : courses.length ? (
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left">Actions</th>
                      <th className="px-4 py-2 text-left">Course</th>
                      <th className="px-4 py-2 text-left">Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c) => (
                      <tr
                        key={c.id}
                        className="border-t hover:bg-gray-50 transition"
                      >
                        <td className="px-4 py-3 flex gap-2">
                          <button
                            onClick={() => handleEdit(c)}
                            className="px-2 py-1 bg-blue-900 text-white rounded"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(c.id)}
                            className="px-2 py-1 bg-blue-400 text-white rounded"
                          >
                            Delete
                          </button>
                        </td>
                        <td className="px-4 py-3">{c.title}</td>
                        <td className="px-4 py-3">{c.category?.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-gray-500">No courses found.</p>
              )}
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded-2xl shadow space-y-4"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <PlusCircle size={18} />
                {editing ? "Edit Course" : "Add New Course"}
              </h2>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Course Title"
                className="w-full border px-3 py-2 rounded"
              />

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description"
                rows="3"
                className="w-full border px-3 py-2 rounded"
              ></textarea>

              <input
                type="text"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="Duration"
                className="w-full border px-3 py-2 rounded"
              />

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="Price"
                className="w-full border px-3 py-2 rounded"
              />

              <select
                name="category_id"
                value={form.category_id}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option value={cat.id} key={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="file"
                name="image"
                onChange={handleChange}
                className="w-full"
              />

              <button
                type="submit"
                className="w-full bg-blue-900 text-white py-2 rounded hover:bg-indigo-700"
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
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}

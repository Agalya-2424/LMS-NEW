import React, { useEffect, useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]); // 👈 new state for categories
  const [loading, setLoading] = useState(true);

  // Add form state
  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    duration: "",
  });
  const [newImageFile, setNewImageFile] = useState(null);
  const [newImagePreview, setNewImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Edit modal state
  const [isEditing, setIsEditing] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [editingImageFile, setEditingImageFile] = useState(null);
  const [editingImagePreview, setEditingImagePreview] = useState(null);

  const API_URL = "http://127.0.0.1:8000/api/courses/";
  const CAT_URL = "http://127.0.0.1:8000/api/categories/"; // 👈 categories endpoint

  // Fetch courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch courses");
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await fetch(CAT_URL);
      if (!res.ok) throw new Error("Failed to fetch categories");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchCategories();
  }, []);

  // Helpers for form inputs
  const handleChange = (e) => {
    setNewCourse((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0] || null;
    setNewImageFile(file);
    setNewImagePreview(file ? URL.createObjectURL(file) : null);
  };

  // Add course
  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      let body;
      let headers = {};

      if (newImageFile) {
        body = new FormData();
        body.append("title", newCourse.title);
        body.append("category", parseInt(newCourse.category)); // 👈 ensure ID
        body.append("description", newCourse.description);
        if (newCourse.price !== "") body.append("price", newCourse.price);
        body.append("duration", newCourse.duration);
        body.append("image", newImageFile);
      } else {
        body = JSON.stringify({
          ...newCourse,
          category: parseInt(newCourse.category),
        });
        headers["Content-Type"] = "application/json";
      }

      const res = await fetch(API_URL, {
        method: "POST",
        headers,
        body,
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Add response error:", res.status, text);
        try {
          const json = JSON.parse(text);
          alert("Add failed: " + JSON.stringify(json));
        } catch {
          alert("Add failed: " + res.status);
        }
        return;
      }

      setNewCourse({
        title: "",
        category: "",
        description: "",
        price: "",
        duration: "",
      });
      setNewImageFile(null);
      setNewImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchCourses();
    } catch (err) {
      console.error("Add error:", err);
      alert("Add error. See console.");
    }
  };

  // Delete course
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      const res = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
      if (res.ok) fetchCourses();
      else {
        const text = await res.text();
        console.error("Delete failed:", res.status, text);
        alert("Delete failed. See console.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete error. See console.");
    }
  };

  // Open edit modal
  const openEditModal = (course) => {
    setIsEditing(true);
    setEditingCourse({
      id: course.id,
      title: course.title || "",
      category: course.category?.id || course.category || "", // 👈 ID-based
      description: course.description || "",
      price: course.price || "",
      duration: course.duration || "",
      image: course.image || null,
    });
    setEditingImageFile(null);
    setEditingImagePreview(course.image || null);
  };

  const closeEditModal = () => {
    setIsEditing(false);
    setEditingCourse(null);
    setEditingImageFile(null);
    setEditingImagePreview(null);
  };

  const handleEditChange = (e) => {
    setEditingCourse((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditFileChange = (e) => {
    const f = e.target.files[0] || null;
    setEditingImageFile(f);
    setEditingImagePreview(f ? URL.createObjectURL(f) : null);
  };

  // Save edits
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingCourse) return;

    try {
      let body;
      let headers = {};

      if (editingImageFile) {
        body = new FormData();
        body.append("title", editingCourse.title);
        body.append("category", parseInt(editingCourse.category));
        body.append("description", editingCourse.description);
        if (editingCourse.price !== "")
          body.append("price", editingCourse.price);
        body.append("duration", editingCourse.duration);
        body.append("image", editingImageFile);
      } else {
        body = JSON.stringify({
          title: editingCourse.title,
          category: parseInt(editingCourse.category),
          description: editingCourse.description,
          price: editingCourse.price,
          duration: editingCourse.duration,
        });
        headers["Content-Type"] = "application/json";
      }

      const res = await fetch(`${API_URL}${editingCourse.id}/`, {
        method: "PATCH",
        headers,
        body,
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Update failed:", res.status, text);
        alert("Update failed. See console.");
        return;
      }

      closeEditModal();
      fetchCourses();
    } catch (err) {
      console.error("Update error:", err);
      alert("Update error. See console.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar role="admin" />
      </div>

      {/* Main */}
      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 z-50 bg-white shadow">
          <Navbar2 />
        </div>

        <main className="p-6 space-y-6">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mb-6">
            Manage, Add, Edit, and Delete Courses dynamically.
          </p>

          {/* ADD COURSE FORM */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Add New Course</h2>
            <form
              onSubmit={handleAdd}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
                name="title"
                placeholder="Course Title"
                value={newCourse.title}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />

              {/* 👇 Category dropdown instead of text input */}
              <select
                name="category"
                value={newCourse.category}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="duration"
                placeholder="Duration (e.g. 4 weeks)"
                value={newCourse.duration}
                onChange={handleChange}
                className="border p-2 rounded"
              />
              <input
                type="number"
                name="price"
                placeholder="Price (₹)"
                value={newCourse.price}
                onChange={handleChange}
                className="border p-2 rounded"
              />
              <textarea
                name="description"
                placeholder="Course Description"
                value={newCourse.description}
                onChange={handleChange}
                className="border p-2 rounded col-span-full"
              />
              <div className="col-span-full flex items-center gap-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border p-2 rounded"
                />
                {newImagePreview && (
                  <img
                    src={newImagePreview}
                    alt="preview"
                    className="h-20 w-20 object-cover rounded"
                  />
                )}
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded col-span-full hover:bg-blue-700 transition"
              >
                Add Course
              </button>
            </form>
          </div>

          {/* COURSE LIST */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">All Courses</h2>
            {loading ? (
              <p className="text-gray-500">Loading...</p>
            ) : courses.length === 0 ? (
              <p className="text-gray-500">No courses found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-gray-50 p-4 rounded-lg shadow-sm border hover:shadow-md transition"
                  >
                    {course.image ? (
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}

                    <h3 className="text-lg font-semibold mt-3 text-gray-800">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Category: {course.category?.name || course.category}
                    </p>
                    <p className="text-gray-600 mt-2">{course.description}</p>
                    <p className="font-bold text-indigo-600 mt-2">
                      ₹{course.price}
                    </p>
                    <p className="text-sm text-gray-500">
                      Duration: {course.duration}
                    </p>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => openEditModal(course)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* EDIT MODAL */}
      {isEditing && editingCourse && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-11/12 md:w-2/3 lg:w-1/2 p-6">
            <h3 className="text-xl font-semibold mb-4">Edit Course</h3>
            <form onSubmit={handleSaveEdit} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  name="title"
                  placeholder="Course Title"
                  value={editingCourse.title}
                  onChange={handleEditChange}
                  className="border p-2 rounded"
                  required
                />

                {/* 👇 category dropdown inside edit modal */}
                <select
                  name="category"
                  value={editingCourse.category}
                  onChange={handleEditChange}
                  className="border p-2 rounded"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  name="duration"
                  placeholder="Duration"
                  value={editingCourse.duration}
                  onChange={handleEditChange}
                  className="border p-2 rounded"
                />
                <input
                  type="number"
                  name="price"
                  placeholder="Price (₹)"
                  value={editingCourse.price}
                  onChange={handleEditChange}
                  className="border p-2 rounded"
                />
              </div>

              <textarea
                name="description"
                placeholder="Description"
                value={editingCourse.description}
                onChange={handleEditChange}
                className="border p-2 rounded w-full"
              />

              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleEditFileChange}
                  className="border p-2 rounded"
                />
                {editingImagePreview && (
                  <img
                    src={editingImagePreview}
                    alt="edit-preview"
                    className="h-20 w-20 object-cover rounded"
                  />
                )}
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="px-4 py-2 rounded border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



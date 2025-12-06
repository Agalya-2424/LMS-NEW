import React, { useEffect, useState } from "react";
import API from "../api";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import { motion } from "framer-motion";
import { Plus, Trash2, Video, Edit, X, Calendar, Clock, Users, ExternalLink, Play, CheckCircle, XCircle } from "lucide-react";

export default function StaffLiveClasses() {
  const [liveClasses, setLiveClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  // Create/Edit Form
  const [form, setForm] = useState({
    title: "",
    description: "",
    meeting_link: "",
    scheduled_date: "",
    scheduled_time: "",
    duration: 60,
    status: "scheduled",
    course: "",
  });

  useEffect(() => {
    fetchLiveClasses();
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

  const fetchLiveClasses = async () => {
    try {
      const res = await API.get("staff/live-classes/");
      setLiveClasses(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching live classes:", error);
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      meeting_link: "",
      scheduled_date: "",
      scheduled_time: "",
      duration: 60,
      status: "scheduled",
      course: "",
    });
    setSelectedClass(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowCreateModal(true);
  };

  const openEditModal = (liveClass) => {
    const date = new Date(liveClass.scheduled_date);
    setForm({
      title: liveClass.title,
      description: liveClass.description || "",
      meeting_link: liveClass.meeting_link || "",
      scheduled_date: date.toISOString().split('T')[0],
      scheduled_time: date.toTimeString().slice(0, 5),
      duration: liveClass.duration,
      status: liveClass.status,
      course: liveClass.course || "",
    });
    setSelectedClass(liveClass);
    setShowEditModal(true);
  };

  const createLiveClass = async () => {
    if (!form.title.trim() || !form.scheduled_date || !form.scheduled_time) {
      return alert("Please fill all required fields");
    }

    try {
      const scheduledDateTime = new Date(`${form.scheduled_date}T${form.scheduled_time}`);
      const payload = {
        title: form.title,
        description: form.description,
        meeting_link: form.meeting_link,
        scheduled_date: scheduledDateTime.toISOString(),
        duration: parseInt(form.duration) || 60,
        status: form.status,
      };
      if (form.course) payload.course = parseInt(form.course);

      const res = await API.post("staff/live-classes/", payload);
      setLiveClasses([res.data, ...liveClasses]);
      resetForm();
      setShowCreateModal(false);
      alert("Live class created successfully!");
    } catch (error) {
      console.error("Error creating live class:", error);
      alert("Failed to create live class. Please try again.");
    }
  };

  const updateLiveClass = async () => {
    if (!form.title.trim() || !form.scheduled_date || !form.scheduled_time) {
      return alert("Please fill all required fields");
    }

    try {
      const scheduledDateTime = new Date(`${form.scheduled_date}T${form.scheduled_time}`);
      const payload = {
        title: form.title,
        description: form.description,
        meeting_link: form.meeting_link,
        scheduled_date: scheduledDateTime.toISOString(),
        duration: parseInt(form.duration) || 60,
        status: form.status,
      };
      if (form.course) payload.course = parseInt(form.course);

      const res = await API.put(`staff/live-classes/${selectedClass.id}/`, payload);
      setLiveClasses(liveClasses.map(lc => lc.id === selectedClass.id ? res.data : lc));
      resetForm();
      setShowEditModal(false);
      alert("Live class updated successfully!");
    } catch (error) {
      console.error("Error updating live class:", error);
      alert("Failed to update live class. Please try again.");
    }
  };

  const deleteLiveClass = async (id) => {
    if (!window.confirm("Delete this live class?")) return;

    try {
      await API.delete(`staff/live-classes/${id}/`);
      setLiveClasses(liveClasses.filter(lc => lc.id !== id));
      alert("Live class deleted successfully!");
    } catch (error) {
      console.error("Error deleting live class:", error);
      alert("Failed to delete live class. Please try again.");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-700";
      case "live":
        return "bg-green-100 text-green-700";
      case "completed":
        return "bg-gray-100 text-gray-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "scheduled":
        return <Calendar size={16} />;
      case "live":
        return <Play size={16} />;
      case "completed":
        return <CheckCircle size={16} />;
      case "cancelled":
        return <XCircle size={16} />;
      default:
        return <Calendar size={16} />;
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
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <Video className="text-purple-600" /> Live Classes
              </h1>
              <p className="text-gray-600 mt-1">
                Schedule and manage live online classes for your students.
              </p>
            </div>
            <button
              onClick={openCreateModal}
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition flex items-center gap-2"
            >
              <Plus size={20} /> Schedule Class
            </button>
          </header>

          {/* Create Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Schedule New Live Class</h2>
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      resetForm();
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Class Title *"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />

                  <textarea
                    placeholder="Description (Optional)"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    rows="3"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />

                  <input
                    type="url"
                    placeholder="Meeting Link (Zoom/Google Meet/etc.)"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={form.meeting_link}
                    onChange={(e) => setForm({ ...form, meeting_link: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Date *</label>
                      <input
                        type="date"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.scheduled_date}
                        onChange={(e) => setForm({ ...form, scheduled_date: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Time *</label>
                      <input
                        type="time"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.scheduled_time}
                        onChange={(e) => setForm({ ...form, scheduled_time: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Duration (minutes)</label>
                      <input
                        type="number"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.duration}
                        onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 60 })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Status</label>
                      <select
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                      >
                        <option value="scheduled">Scheduled</option>
                        <option value="live">Live</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  <select
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                  >
                    <option value="">Select Course (Optional)</option>
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>

                  <div className="flex gap-3">
                    <button
                      onClick={createLiveClass}
                      className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Schedule Class
                    </button>
                    <button
                      onClick={() => {
                        setShowCreateModal(false);
                        resetForm();
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Edit Modal */}
          {showEditModal && selectedClass && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Edit Live Class</h2>
                  <button
                    onClick={() => {
                      setShowEditModal(false);
                      resetForm();
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Class Title *"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />

                  <textarea
                    placeholder="Description (Optional)"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    rows="3"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />

                  <input
                    type="url"
                    placeholder="Meeting Link (Zoom/Google Meet/etc.)"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={form.meeting_link}
                    onChange={(e) => setForm({ ...form, meeting_link: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Date *</label>
                      <input
                        type="date"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.scheduled_date}
                        onChange={(e) => setForm({ ...form, scheduled_date: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Time *</label>
                      <input
                        type="time"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.scheduled_time}
                        onChange={(e) => setForm({ ...form, scheduled_time: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Duration (minutes)</label>
                      <input
                        type="number"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.duration}
                        onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 60 })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Status</label>
                      <select
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                      >
                        <option value="scheduled">Scheduled</option>
                        <option value="live">Live</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  <select
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                  >
                    <option value="">Select Course (Optional)</option>
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>

                  <div className="flex gap-3">
                    <button
                      onClick={updateLiveClass}
                      className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Update Class
                    </button>
                    <button
                      onClick={() => {
                        setShowEditModal(false);
                        resetForm();
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Live Classes List */}
          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Loading...</p>
            </div>
          ) : liveClasses.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow">
              <Video size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No live classes scheduled. Create your first one!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {liveClasses.map((liveClass) => {
                const scheduledDate = new Date(liveClass.scheduled_date);
                const isPast = scheduledDate < new Date();
                
                return (
                  <motion.div
                    key={liveClass.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-5 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <Video size={18} className="text-purple-600" /> {liveClass.title}
                      </h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditModal(liveClass)}
                          className="text-blue-500 hover:text-blue-700"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => deleteLiveClass(liveClass.id)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {liveClass.description && (
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{liveClass.description}</p>
                    )}

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={16} />
                        <span>{scheduledDate.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock size={16} />
                        <span>{scheduledDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({liveClass.duration} min)</span>
                      </div>
                      {liveClass.meeting_link && (
                        <a
                          href={liveClass.meeting_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700"
                        >
                          <ExternalLink size={16} />
                          <span>Join Meeting</span>
                        </a>
                      )}
                      <div className="flex items-center gap-2 text-sm">
                        <Users size={16} className="text-gray-400" />
                        <span className="text-gray-600">{liveClass.attendees_count || 0} attendees</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(liveClass.status)}`}>
                        {getStatusIcon(liveClass.status)}
                        {liveClass.status.charAt(0).toUpperCase() + liveClass.status.slice(1)}
                      </span>
                      {liveClass.course_title && (
                        <span className="text-xs text-gray-400">{liveClass.course_title}</span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}










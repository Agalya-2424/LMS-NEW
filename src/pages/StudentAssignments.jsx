import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { motion } from "framer-motion";
import { ClipboardList, CheckCircle, AlertTriangle, Clock, FileText, Upload, Download, Calendar, BookOpen, User } from "lucide-react";

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionFile, setSubmissionFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAssignments();
    fetchSubmissions();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("student/assignments/");
      setAssignments(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      console.error("Failed to load assignments:", err);
      setError("Unable to load assignments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    try {
      // Fetch submissions if endpoint exists
      // For now, we'll track locally
    } catch (err) {
      console.error("Failed to load submissions:", err);
    }
  };

  const handleFileChange = (e) => {
    setSubmissionFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!selectedAssignment || !submissionFile) {
      alert("Please select a file to submit");
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("assignment", selectedAssignment.id);
      formData.append("file", submissionFile);

      await API.post("assignments/submit/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Assignment submitted successfully!");
      setShowSubmitModal(false);
      setSelectedAssignment(null);
      setSubmissionFile(null);
      fetchAssignments();
    } catch (err) {
      console.error("Failed to submit assignment:", err);
      alert("Failed to submit assignment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const getAssignmentStatus = (assignment) => {
    if (!assignment.due_date) return "pending";
    const dueDate = new Date(assignment.due_date);
    const now = new Date();
    if (now > dueDate) return "overdue";
    return "pending";
  };

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => getAssignmentStatus(a) === "pending").length,
    overdue: assignments.filter(a => getAssignmentStatus(a) === "overdue").length,
  };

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
          <header>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <ClipboardList className="text-indigo-600" /> My Assignments
            </h1>
            <p className="text-gray-600 mt-1">
              View, track, and submit your assignments. Stay on top of deadlines!
            </p>
          </header>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl shadow-lg text-white"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm font-medium">Total Assignments</p>
                  <p className="text-3xl font-bold mt-2">{stats.total}</p>
                </div>
                <FileText size={32} className="text-indigo-200" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-6 rounded-2xl shadow-lg text-white"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Pending</p>
                  <p className="text-3xl font-bold mt-2">{stats.pending}</p>
                </div>
                <Clock size={32} className="text-yellow-200" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-2xl shadow-lg text-white"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Overdue</p>
                  <p className="text-3xl font-bold mt-2">{stats.overdue}</p>
                </div>
                <AlertTriangle size={32} className="text-red-200" />
              </div>
            </motion.div>
          </div>

          {loading ? (
            <div className="bg-white p-6 rounded-2xl shadow animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 bg-gray-200 rounded" />
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">{error}</div>
          ) : (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {assignments.length ? (
                assignments.map((assignment) => {
                  const status = getAssignmentStatus(assignment);
                  const isOverdue = status === "overdue";
                  
                  return (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.02 }}
                      className={`bg-white rounded-2xl shadow-md p-6 border-2 transition-all ${
                        isOverdue ? "border-red-200 hover:border-red-300" : "border-gray-100 hover:border-indigo-200"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <FileText className="text-indigo-600" size={20} />
                            {assignment.title}
                          </h2>
                          {assignment.description && (
                            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                              {assignment.description}
                            </p>
                          )}
                        </div>
                        <StatusPill status={status} />
                      </div>

                      <div className="space-y-3 mb-4">
                        {assignment.course_title && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <BookOpen size={16} />
                            <span>{assignment.course_title}</span>
                          </div>
                        )}
                        {assignment.staff_name && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <User size={16} />
                            <span>By: {assignment.staff_name}</span>
                          </div>
                        )}
                        {assignment.due_date && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar size={16} />
                            <span>
                              Due: {new Date(assignment.due_date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                        )}
                        {assignment.created_at && (
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <Clock size={14} />
                            <span>
                              Created: {new Date(assignment.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {assignment.file && (
                          <a
                            href={assignment.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center justify-center gap-2 text-sm font-medium"
                          >
                            <Download size={16} />
                            Download
                          </a>
                        )}
                        <button
                          onClick={() => {
                            setSelectedAssignment(assignment);
                            setShowSubmitModal(true);
                          }}
                          className={`flex-1 px-4 py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm font-medium ${
                            isOverdue
                              ? "bg-red-100 text-red-700 hover:bg-red-200"
                              : "bg-indigo-600 text-white hover:bg-indigo-700"
                          }`}
                        >
                          <Upload size={16} />
                          Submit
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="col-span-full text-center py-16 bg-white rounded-2xl shadow border-2 border-dashed border-gray-200">
                  <ClipboardList size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg font-medium">No assignments found</p>
                  <p className="text-gray-400 text-sm mt-2">Check back later for new assignments</p>
                </div>
              )}
            </section>
          )}

          {/* Submit Modal */}
          {showSubmitModal && selectedAssignment && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Submit Assignment: {selectedAssignment.title}
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload File
                    </label>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      accept=".pdf,.doc,.docx,.txt"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSubmit}
                      disabled={!submissionFile || submitting}
                      className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Submit"}
                    </button>
                    <button
                      onClick={() => {
                        setShowSubmitModal(false);
                        setSelectedAssignment(null);
                        setSubmissionFile(null);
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
        </main>
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  if (status === "overdue") {
    return (
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200">
        <AlertTriangle size={14} /> Overdue
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700 border border-yellow-200">
      <Clock size={14} /> Pending
    </span>
  );
}















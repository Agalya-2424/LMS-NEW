import React, { useEffect, useState } from "react";
import API from "../api";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import { motion } from "framer-motion";
import { Plus, Trash2, FileText, Edit, X, Check, Clock, Target } from "lucide-react";

export default function StaffQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  // Create Quiz Form
  const [quizForm, setQuizForm] = useState({
    title: "",
    description: "",
    time_limit: 30,
    passing_score: 60,
    course: "",
  });

  // Question Form
  const [questionForm, setQuestionForm] = useState({
    question_text: "",
    question_type: "multiple_choice",
    points: 1,
    options: [{ option_text: "", is_correct: false }],
  });

  useEffect(() => {
    fetchQuizzes();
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

  const fetchQuizzes = async () => {
    try {
      const res = await API.get("staff/quizzes/");
      setQuizzes(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
      setLoading(false);
    }
  };

  const createQuiz = async () => {
    if (!quizForm.title.trim()) {
      return alert("Please enter quiz title");
    }

    try {
      const payload = {
        ...quizForm,
        course: quizForm.course ? parseInt(quizForm.course) : null,
      };
      const res = await API.post("staff/quizzes/", payload);
      setQuizzes([res.data, ...quizzes]);
      setQuizForm({
        title: "",
        description: "",
        time_limit: 30,
        passing_score: 60,
        course: "",
      });
      setShowCreateModal(false);
      alert("Quiz created successfully!");
    } catch (error) {
      console.error("Error creating quiz:", error);
      alert("Failed to create quiz. Please try again.");
    }
  };

  const deleteQuiz = async (id) => {
    if (!window.confirm("Delete this quiz? All questions will be deleted too.")) return;

    try {
      await API.delete(`staff/quizzes/${id}/`);
      setQuizzes(quizzes.filter((q) => q.id !== id));
      alert("Quiz deleted successfully!");
    } catch (error) {
      console.error("Error deleting quiz:", error);
      alert("Failed to delete quiz. Please try again.");
    }
  };

  const openQuestionModal = (quiz) => {
    setSelectedQuiz(quiz);
    setQuestionForm({
      question_text: "",
      question_type: "multiple_choice",
      points: 1,
      options: [{ option_text: "", is_correct: false }],
    });
    setShowQuestionModal(true);
  };

  const addOption = () => {
    setQuestionForm({
      ...questionForm,
      options: [...questionForm.options, { option_text: "", is_correct: false }],
    });
  };

  const updateOption = (index, field, value) => {
    const newOptions = [...questionForm.options];
    newOptions[index] = { ...newOptions[index], [field]: value };
    setQuestionForm({ ...questionForm, options: newOptions });
  };

  const removeOption = (index) => {
    if (questionForm.options.length > 1) {
      setQuestionForm({
        ...questionForm,
        options: questionForm.options.filter((_, i) => i !== index),
      });
    }
  };

  const createQuestion = async () => {
    if (!questionForm.question_text.trim()) {
      return alert("Please enter question text");
    }
    if (questionForm.options.length < 2) {
      return alert("Please add at least 2 options");
    }
    if (!questionForm.options.some((opt) => opt.is_correct)) {
      return alert("Please mark at least one option as correct");
    }

    try {
      // Create question
      const questionRes = await API.post("staff/quizzes/questions/", {
        quiz: selectedQuiz.id,
        question_text: questionForm.question_text,
        question_type: questionForm.question_type,
        points: questionForm.points,
        order: selectedQuiz.questions_count || 0,
      });

      // Create options
      for (let i = 0; i < questionForm.options.length; i++) {
        await API.post("staff/quizzes/options/", {
          question: questionRes.data.id,
          option_text: questionForm.options[i].option_text,
          is_correct: questionForm.options[i].is_correct,
          order: i,
        });
      }

      // Refresh quizzes to get updated question count
      fetchQuizzes();
      setShowQuestionModal(false);
      alert("Question added successfully!");
    } catch (error) {
      console.error("Error creating question:", error);
      alert("Failed to create question. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar role="staff" />
      </div>

      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800">📝 Quizzes</h1>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition flex items-center gap-2"
            >
              <Plus size={20} /> Create Quiz
            </button>
          </div>

          {/* Create Quiz Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Create New Quiz</h2>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Quiz Title"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={quizForm.title}
                    onChange={(e) => setQuizForm({ ...quizForm, title: e.target.value })}
                  />

                  <textarea
                    placeholder="Description (Optional)"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    rows="3"
                    value={quizForm.description}
                    onChange={(e) => setQuizForm({ ...quizForm, description: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Time Limit (minutes)</label>
                      <input
                        type="number"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={quizForm.time_limit}
                        onChange={(e) => setQuizForm({ ...quizForm, time_limit: parseInt(e.target.value) || 30 })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Passing Score (%)</label>
                      <input
                        type="number"
                        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                        value={quizForm.passing_score}
                        onChange={(e) => setQuizForm({ ...quizForm, passing_score: parseInt(e.target.value) || 60 })}
                      />
                    </div>
                  </div>

                  <select
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    value={quizForm.course}
                    onChange={(e) => setQuizForm({ ...quizForm, course: e.target.value })}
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
                      onClick={createQuiz}
                      className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Create Quiz
                    </button>
                    <button
                      onClick={() => setShowCreateModal(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Add Question Modal */}
          {showQuestionModal && selectedQuiz && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-6 w-full max-w-2xl shadow-xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Add Question to: {selectedQuiz.title}</h2>
                  <button
                    onClick={() => setShowQuestionModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <textarea
                    placeholder="Question Text"
                    className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                    rows="3"
                    value={questionForm.question_text}
                    onChange={(e) => setQuestionForm({ ...questionForm, question_text: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <select
                      className="p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                      value={questionForm.question_type}
                      onChange={(e) => setQuestionForm({ ...questionForm, question_type: e.target.value })}
                    >
                      <option value="multiple_choice">Multiple Choice</option>
                      <option value="true_false">True/False</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Points"
                      className="p-3 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                      value={questionForm.points}
                      onChange={(e) => setQuestionForm({ ...questionForm, points: parseInt(e.target.value) || 1 })}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium">Options</label>
                      <button
                        onClick={addOption}
                        className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                      >
                        <Plus size={16} /> Add Option
                      </button>
                    </div>
                    {questionForm.options.map((option, index) => (
                      <div key={index} className="flex items-center gap-2 mb-2">
                        <input
                          type="text"
                          placeholder={`Option ${index + 1}`}
                          className="flex-1 p-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
                          value={option.option_text}
                          onChange={(e) => updateOption(index, "option_text", e.target.value)}
                        />
                        <button
                          onClick={() => updateOption(index, "is_correct", !option.is_correct)}
                          className={`p-2 rounded-lg ${
                            option.is_correct
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                          title="Mark as correct"
                        >
                          <Check size={18} />
                        </button>
                        {questionForm.options.length > 1 && (
                          <button
                            onClick={() => removeOption(index)}
                            className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                          >
                            <X size={18} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={createQuestion}
                      className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Add Question
                    </button>
                    <button
                      onClick={() => setShowQuestionModal(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Quizzes List */}
          {loading ? (
            <p className="text-gray-600 text-center">Loading...</p>
          ) : quizzes.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No quizzes found. Create your first quiz!</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {quizzes.map((quiz) => (
                <motion.div
                  key={quiz.id}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white p-5 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <FileText size={18} /> {quiz.title}
                    </h3>
                    <button
                      onClick={() => deleteQuiz(quiz.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {quiz.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{quiz.description}</p>
                  )}

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{quiz.time_limit} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target size={16} />
                      <span>{quiz.passing_score}%</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-3">
                    Questions: {quiz.questions_count || 0}
                  </div>

                  {quiz.course_title && (
                    <div className="text-xs text-gray-400 mb-3">
                      Course: {quiz.course_title}
                    </div>
                  )}

                  <button
                    onClick={() => openQuestionModal(quiz)}
                    className="w-full px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition flex items-center justify-center gap-2"
                  >
                    <Plus size={16} /> Add Question
                  </button>

                  <p className="text-right text-xs text-gray-400 mt-3">
                    {new Date(quiz.created_at).toLocaleDateString()}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}










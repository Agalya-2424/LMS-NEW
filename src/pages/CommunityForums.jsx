// src/pages/CommunityForums.jsx

import React, { useState } from "react";
import { MessageSquare, Send, User } from "lucide-react";

const categories = [
  "Frontend Development",
  "Backend & APIs",
  "Data Structures",
  "Career & Placement",
  "General Discussion",
];

const CommunityForums = () => {
  const [discussions, setDiscussions] = useState([
    {
      id: 1,
      username: "Prithive",
      title: "How to optimize React performance?",
      category: "Frontend Development",
      description: "I’m trying to reduce re-renders in my React app. Any tips?",
      replies: 4,
      date: "Oct 30, 2025",
    },
    {
      id: 2,
      username: "Rithika",
      title: "Best roadmap for backend dev?",
      category: "Backend & APIs",
      description: "What’s the best order to learn Node, Express, and MongoDB?",
      replies: 2,
      date: "Oct 29, 2025",
    },
    {
      id: 3,
      username: "Pradeesha",
      title: "Carrer and Support",
      category: "Career & Placements",
      description: "Is it good to go with Skills First?",
      replies: 5,
      date: "Apr 8, 2025",
    },
    {
      id: 4,
      username: "Sidhharth",
      title: "Everybody should know Everything",
      category: "General",
      description: "What is the best way to finish the skill Faster?",
      replies: 7,
      date: "Sep 19, 2025",
    },
  ]);

  const [formData, setFormData] = useState({
    username: "",
    title: "",
    category: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.username &&
      formData.title &&
      formData.category &&
      formData.description
    ) {
      const newDiscussion = {
        id: Date.now(),
        ...formData,
        replies: 0,
        date: new Date().toLocaleDateString(),
      };
      setDiscussions([newDiscussion, ...discussions]);
      setFormData({ username: "", title: "", category: "", description: "" });
    } else {
      alert("Please fill all fields before posting!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2 mt-15">
          Community & Forums
        </h1>
        <p className="text-gray-600">
          Discuss, share, and learn with other learners and developers!
        </p>
      </div>

      {/* Start Discussion Form */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-900" />
          Start a New Discussion
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg p-2"
          />

          <input
            type="text"
            placeholder="Discussion Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg p-2"
          />

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            <option value="">Select Category</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <textarea
            placeholder="Write your question or topic..."
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg p-2"
            rows="4"
          />

          <button
            type="submit"
            className="bg-blue-900 hover:bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Send className="w-4 h-4" /> Post Discussion
          </button>
        </form>
      </div>

      {/* Discussions List */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {discussions.map((d) => (
          <div
            key={d.id}
            className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-gray-500" />
              <p className="font-semibold text-gray-700">{d.username}</p>
            </div>
            <h3 className="text-lg font-semibold text-blue-900 mb-1">
              {d.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{d.description}</p>
            <div className="flex justify-between text-sm text-gray-500">
              <span className="bg-indigo-100 text-blue-900 px-3 py-1 rounded-full">
                {d.category}
              </span>
              <span>{d.replies} replies</span>
              <span>{d.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityForums;

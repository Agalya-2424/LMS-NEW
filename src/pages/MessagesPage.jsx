import React, { useEffect, useState } from "react";
import axios from "axios";
import API from "../api";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await API.get("messages/");
      setMessages(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching messages:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading messages...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar2 />

        {/* Page Content */}
        <div className="p-6 overflow-y-auto">
          <h1 className="text-3xl font-semibold mb-6 text-gray-800">
            📩 Contact Messages
          </h1>

          {messages.length === 0 ? (
            <p className="text-gray-600">No messages found.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white shadow-md p-5 rounded-2xl border border-gray-200 hover:shadow-lg transition"
                >
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {msg.name}
                  </h2>
                  <p className="text-sm text-gray-500 mb-1">{msg.email}</p>
                  <p className="text-gray-700 mb-4 line-clamp-4">{msg.message}</p>
                  <p className="text-xs text-gray-400 text-right">
                    {new Date(msg.created_at).toLocaleString()}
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

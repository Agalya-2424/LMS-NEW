import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { motion } from "framer-motion";
import { RefreshCw, MessageSquare } from "lucide-react";

export default function StaffMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("staff/messages/");
      setMessages(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Unable to load messages. Please try again.");
    } finally {
      setLoading(false);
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
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <MessageSquare className="text-purple-600" /> Staff Messages
              </h1>
              <p className="text-gray-600 mt-1">
                View the latest communications from students and administrators.
              </p>
            </div>
            <button
              onClick={fetchMessages}
              className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-60"
              disabled={loading}
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </header>

          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
                  <div className="h-3 bg-gray-200 rounded w-full mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>
          )}

          {!loading && !error && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {messages.length === 0 ? (
                <div className="col-span-full text-center py-16 bg-white rounded-2xl shadow">
                  <p className="text-gray-500">No messages found.</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition-all border border-gray-100"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <h2 className="text-lg font-semibold text-gray-800">{msg.sender_name}</h2>
                        <p className="text-xs text-gray-500">{msg.sender_email}</p>
                      </div>
                      <span className="text-sm text-gray-500">
                        {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ""}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{msg.message}</p>
                  </motion.div>
                ))
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

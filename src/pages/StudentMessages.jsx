import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { motion } from "framer-motion";
import { MessageSquare, Send, Bell, Mail, CheckCircle, Clock } from "lucide-react";

export default function StudentMessages() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const [userRes, messagesRes] = await Promise.all([
          API.get("user/role/").catch(() => ({ data: {} })),
          API.get("messages/"),
        ]);

        const user = userRes.data || {};
        setForm((prev) => ({
          ...prev,
          name: user.username || prev.name,
          email: user.email || prev.email,
        }));

        setMessages(Array.isArray(messagesRes.data) ? messagesRes.data.slice(0, 6) : []);
        setError("");
      } catch (err) {
        console.error("Failed to load messages:", err);
        setError("Unable to load messages. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await API.post("contact/submit/", form);
      setSuccess("Message sent successfully!");
      setForm((prev) => ({ ...prev, message: "" }));
    } catch (err) {
      console.error("Failed to send message:", err);
      setError("Unable to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
          <header className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
            <h1 className="text-3xl font-bold flex items-center gap-2 mb-2">
              <MessageSquare size={32} /> Messages & Support
            </h1>
            <p className="text-purple-100">
              View recent announcements and reach out to the admin team for support.
            </p>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-6">
                <Bell className="text-purple-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-800">Recent Announcements</h2>
              </div>
              {loading ? (
                <div className="space-y-3 animate-pulse">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 bg-gray-200 rounded-xl" />
                  ))}
                </div>
              ) : error ? (
                <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">{error}</div>
              ) : messages.length ? (
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-2 border-purple-100 rounded-xl p-5 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                            <Mail className="text-white" size={18} />
                          </div>
                          <p className="font-bold text-gray-800">{msg.name}</p>
                        </div>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock size={12} />
                          {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ""}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{msg.message}</p>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="text-purple-600" size={32} />
                  </div>
                  <p className="text-gray-500 font-medium">No announcements yet.</p>
                  <p className="text-gray-400 text-sm mt-2">Check back later for updates</p>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Send className="text-purple-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-800">Contact Support</h2>
              </div>
              {success && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-3 bg-emerald-50 text-emerald-700 rounded-lg text-sm border border-emerald-200 flex items-center gap-2"
                >
                  <CheckCircle size={16} />
                  {success}
                </motion.div>
              )}
              {error && !loading && (
                <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">{error}</div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition resize-none"
                  placeholder="Let us know how we can help..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 justify-center w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-60 shadow-md font-medium"
              >
                <Send size={16} className={submitting ? "animate-pulse" : ""} />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}















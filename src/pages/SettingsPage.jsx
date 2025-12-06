import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { Save, Palette, Info, Shield } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    site_name: "SkillUp LMS",
    admin_email: "",
    theme_color: "#2563eb",
    about: "",
  });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [settingsRes, statsRes] = await Promise.all([
          API.get("settings/"),
          API.get("dashboard-stats/").catch(() => ({ data: null })),
        ]);
        setSettings((prev) => ({ ...prev, ...(settingsRes.data || {}) }));
        setStats(statsRes.data);
        setMessage({ type: "", text: "" });
      } catch (err) {
        console.error("Error loading settings:", err);
        setMessage({ type: "error", text: "Unable to load settings. Please try again." });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const { data } = await API.put("settings/", settings);
      setSettings(data);
      setMessage({ type: "success", text: "Settings updated successfully." });
    } catch (err) {
      console.error("Failed to update settings:", err);
      setMessage({ type: "error", text: "Failed to update settings." });
    } finally {
      setSaving(false);
    }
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
          <header>
            <h1 className="text-3xl font-bold text-gray-800">Admin Settings</h1>
            <p className="text-gray-600 mt-1">
              Update platform metadata and review high-level stats pulled from the backend.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Total Courses" value={stats?.totalCourses ?? "-"} icon={<BookIcon />} />
            <StatCard title="Total Students" value={stats?.totalStudents ?? "-"} icon={<UsersIcon />} />
            <StatCard title="Total Enrollments" value={stats?.totalEnrollments ?? "-"} icon={<Shield />} />
          </section>

          <section className="bg-white rounded-2xl shadow p-6">
            {loading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-6 bg-gray-200 rounded w-1/3" />
                <div className="h-10 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded" />
                <div className="h-24 bg-gray-200 rounded" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Website Name</label>
                  <input
                    type="text"
                    name="site_name"
                    value={settings.site_name || ""}
                    onChange={handleChange}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Admin Email</label>
                  <input
                    type="email"
                    name="admin_email"
                    value={settings.admin_email || ""}
                    onChange={handleChange}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 flex items-center gap-2">
                    Theme Color <Palette size={16} className="text-gray-400" />
                  </label>
                  <input
                    type="color"
                    name="theme_color"
                    value={settings.theme_color || "#2563eb"}
                    onChange={handleChange}
                    className="w-20 h-10 border rounded-md cursor-pointer mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 flex items-center gap-2">
                    About Website <Info size={16} className="text-gray-400" />
                  </label>
                  <textarea
                    name="about"
                    rows="4"
                    value={settings.about || ""}
                    onChange={handleChange}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
                  disabled={saving}
                >
                  <Save size={16} className={saving ? "animate-spin" : ""} />
                  {saving ? "Saving..." : "Save Settings"}
                </button>
                {message.text && (
                  <p
                    className={`text-sm font-medium ${
                      message.type === "error" ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {message.text}
                  </p>
                )}
              </form>
            )}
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
      <div className="p-3 rounded-full bg-blue-50 text-blue-600">{icon}</div>
    </div>
  );
}

const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h8l4 2v10l-4 2H8l-4-2V8z"/></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4" strokeWidth="2" stroke="currentColor" fill="none"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M23 20v-2a4 4 0 00-3-3.87"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 3.13a4 4 0 010 7.75"/></svg>;

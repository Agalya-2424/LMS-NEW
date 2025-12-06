import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { UserCog, Shield, Save, Mail } from "lucide-react";

export default function StaffSettings() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", role: "" });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const [userRes, staffRes, statsRes] = await Promise.all([
          API.get("user/role/"),
          API.get("staff/"),
          API.get("staff/dashboard-stats/").catch(() => ({ data: null })),
        ]);

        const user = userRes.data || {};
        const staffMembers = Array.isArray(staffRes.data) ? staffRes.data : [];
        const staffProfile = staffMembers.find(
          (staff) => staff.email?.toLowerCase() === (user.email || "").toLowerCase()
        );

        if (staffProfile) {
          setProfile(staffProfile);
          setForm({
            name: staffProfile.name || "",
            role: staffProfile.role || "",
          });
        } else {
          setProfile({ email: user.email, name: user.username, role: "Staff" });
          setForm({ name: user.username || "", role: "Staff" });
        }

        setStats(statsRes.data);
        setError("");
      } catch (err) {
        console.error("Unable to load staff profile:", err);
        setError("Unable to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile?.id) return;
    setSaving(true);
    setSuccess("");
    setError("");

    try {
      const payload = {
        name: form.name,
        role: form.role,
        email: profile.email,
      };
      await API.put(`staff/${profile.id}/`, payload);
      setProfile((prev) => ({ ...prev, ...payload }));
      setSuccess("Profile updated successfully.");
    } catch (err) {
      console.error("Failed to update profile:", err);
      setError("Unable to save changes. Please try again.");
    } finally {
      setSaving(false);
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
          <header>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <UserCog className="text-emerald-600" /> Staff Settings
            </h1>
            <p className="text-gray-600 mt-1">
              Manage your profile information and review dashboard insights.
            </p>
          </header>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
              <div className="bg-white rounded-2xl p-6 shadow h-40" />
              <div className="bg-white rounded-2xl p-6 shadow h-40" />
              <div className="bg-white rounded-2xl p-6 shadow h-40 lg:col-span-2" />
            </div>
          ) : (
            <>
              {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>}
              {success && <div className="p-4 bg-emerald-50 text-emerald-700 rounded-xl">{success}</div>}

              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ProfileCard profile={profile} stats={stats} />
                <form
                  onSubmit={handleSubmit}
                  className="lg:col-span-2 bg-white rounded-2xl shadow p-6 space-y-4"
                >
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">Update Profile</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Role / Title</label>
                      <input
                        type="text"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Contact Email</label>
                      <div className="flex items-center gap-2 mt-1 px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500">
                        <Mail size={16} />
                        <span>{profile?.email || "N/A"}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition disabled:opacity-60"
                    disabled={saving || !profile?.id}
                  >
                    <Save size={16} className={saving ? "animate-spin" : ""} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </form>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function ProfileCard({ profile, stats }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center text-2xl font-semibold">
          {profile?.name ? profile.name[0]?.toUpperCase() : "S"}
        </div>
        <div>
          <p className="text-sm text-gray-500">Signed in as</p>
          <h3 className="text-xl font-semibold text-gray-900">{profile?.name || "Staff Member"}</h3>
          <p className="text-sm text-gray-500">{profile?.role || "Staff"}</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
        <Shield className="text-emerald-600" />
        <div>
          <p className="text-sm text-gray-500">Account Email</p>
          <p className="text-gray-800 font-medium">{profile?.email || "Not available"}</p>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500 uppercase">Students</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Tasks Completed</p>
            <p className="text-2xl font-bold text-gray-900">{stats.tasksCompleted}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Attendance Rate</p>
            <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Avg Hours</p>
            <p className="text-2xl font-bold text-gray-900">{stats.avgWorkingHours}</p>
          </div>
        </div>
      )}
    </div>
  );
}


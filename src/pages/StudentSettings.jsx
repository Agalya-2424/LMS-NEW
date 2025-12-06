import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import API from "../api";
import { User, BookOpen, Save, Mail } from "lucide-react";

export default function StudentSettings() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const [userRes, studentsRes, enrollmentsRes] = await Promise.all([
          API.get("user/role/").catch(() => ({ data: {} })),
          API.get("students/").catch(() => ({ data: [] })),
          API.get("enrollments/").catch(() => ({ data: [] })),
        ]);

        const user = userRes.data || {};
        const allStudents = Array.isArray(studentsRes.data) ? studentsRes.data : [];
        const studentProfile = allStudents.find(
          (student) => student.email?.toLowerCase() === (user.email || "").toLowerCase()
        );

        const myEnrollments = (Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : []).filter(
          (enrollment) =>
            enrollment.student?.email?.toLowerCase() === (user.email || "").toLowerCase()
        );

        const profileData = {
          id: studentProfile?.id,
          name: studentProfile?.name || user.username || "",
          email: user.email || studentProfile?.email || "",
          enrollments: myEnrollments,
        };

        setProfile(profileData);
        setForm({ name: profileData.name, email: profileData.email });
        setError("");
      } catch (err) {
        console.error("Unable to load student profile:", err);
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
    if (!profile?.id) {
      setError("Profile update not available for this user.");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await API.put(`students/${profile.id}/`, { name: form.name, email: form.email });
      setProfile((prev) => ({ ...prev, name: form.name, email: form.email }));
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
        <Sidebar role="student" />
      </div>

      <div className="flex-1 md:ml-64 flex flex-col">
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <Navbar2 />
        </div>

        <main className="p-6 space-y-6">
          <header className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
            <h1 className="text-3xl font-bold flex items-center gap-2 mb-2">
              <User size={32} /> Student Settings
            </h1>
            <p className="text-rose-100">Update your profile and track enrollment stats.</p>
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
                <ProfileCard profile={profile} />
                <form
                  onSubmit={handleSubmit}
                  className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 space-y-5"
                >
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <User className="text-rose-600" size={20} />
                    Update Profile
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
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
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-lg hover:from-rose-700 hover:to-pink-700 transition disabled:opacity-60 shadow-md font-medium"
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

function ProfileCard({ profile }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
          {profile?.name ? profile.name[0]?.toUpperCase() : "S"}
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase font-medium">Student Account</p>
          <h3 className="text-xl font-bold text-gray-900 mt-1">{profile?.name || "Student"}</h3>
          <p className="text-sm text-gray-500">{profile?.email || "N/A"}</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-gradient-to-r from-rose-50 to-pink-50 border-2 border-rose-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
          <Mail className="text-white" size={18} />
        </div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Contact Email</p>
          <p className="text-gray-800 font-semibold">{profile?.email || "Not available"}</p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-gray-500 uppercase font-semibold">Active Courses</p>
        <div className="flex flex-wrap gap-2">
          {profile?.enrollments?.length ? (
            profile.enrollments.slice(0, 3).map((enrollment) => (
              <span
                key={enrollment.id}
                className="px-3 py-1 rounded-lg text-xs bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 font-medium flex items-center gap-1 border border-rose-200"
              >
                <BookOpen size={12} />
                {enrollment.course_title || enrollment.course?.title || "Course"}
              </span>
            ))
          ) : (
            <span className="text-sm text-gray-400">No active enrollments</span>
          )}
        </div>
      </div>
    </div>
  );
}















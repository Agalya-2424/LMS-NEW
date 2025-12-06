import React, { useEffect, useState } from "react";
import { Search, User } from "lucide-react";
import API from "../api";

export default function Navbar2() {
  const [userInfo, setUserInfo] = useState({
    name: localStorage.getItem("username") || "User",
    role: localStorage.getItem("userRole") || "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      const token =
        localStorage.getItem("access") || localStorage.getItem("token");
      if (!token) {
        setUserInfo({ name: "Guest", role: "" });
        return;
      }
      try {
        const { data } = await API.get("user/role/");
        const normalizedRole =
          data.role === "user" ? "student" : data.role || "";
        setUserInfo({
          name: data.username || "User",
          role: normalizedRole,
        });
      } catch (error) {
        console.error("Failed to load user info:", error);
      }
    };

    fetchUser();
  }, []);

  const roleLabel =
    userInfo.role === "admin"
      ? "Admin Dashboard"
      : userInfo.role === "staff"
      ? "Staff Dashboard"
      : userInfo.role === "student"
      ? "Student Dashboard"
      : "Dashboard";

  return (
    <header className="bg-white border-b">
      <div className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-4">
          <div className="text-lg font-semibold capitalize">{roleLabel}</div>
          <div className="hidden md:block text-sm text-gray-500">
            Welcome back, {userInfo.name}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 gap-2">
            <Search size={16} />
            <input
              className="bg-transparent outline-none text-sm"
              placeholder="Search..."
            />
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-blue-900 border rounded-full px-3 py-1">
              <User size={14} />
              <span>{userInfo.name}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

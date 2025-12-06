import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";

export default function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear tokens and user data
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("user");

    // Small delay so user sees the message
    const timer = setTimeout(() => {
      navigate("/login");
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar2 />

        <div className="flex flex-col justify-center items-center flex-1 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Logging out...
          </h1>
          <p className="text-gray-600">Please wait while we safely sign you out.</p>
          <div className="mt-6">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

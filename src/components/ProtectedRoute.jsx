import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const role = localStorage.getItem("userRole");
  const token = localStorage.getItem("access") || localStorage.getItem("token");

  // If not logged in, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Normalize role: "user" is treated as "student"
  const normalizedRole = role === "user" ? "student" : role;
  const normalizedRequiredRole = requiredRole === "user" ? "student" : requiredRole;

  // If role doesn't match, redirect to their dashboard
  if (requiredRole && normalizedRole !== normalizedRequiredRole) {
    if (normalizedRole === "admin") {
      return <Navigate to="/admin/dashboard/home" replace />;
    } else if (normalizedRole === "staff") {
      return <Navigate to="/staff/dashboard" replace />;
    } else if (normalizedRole === "student") {
      return <Navigate to="/student/dashboard" replace />;
    }
    // If role not set, redirect to login
    return <Navigate to="/login" replace />;
  }

  // Allow access if role matches or no role required
  return children;
}

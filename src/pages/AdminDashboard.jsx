import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar2 from "../components/Navbar2";
import DashboardStats from "../components/DashboardStats";
import OverviewChart from "../components/OverviewChart";
import TopInstructorChart from "../components/TopInstructorChart";
import BestSellingCourses from "../components/BestSellingCourses";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:block w-64 fixed top-0 left-0 h-full bg-white shadow-lg z-40">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Navbar */}
        <div className="sticky top-0 z-50 bg-white shadow">
          <Navbar2 />
        </div>

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">
              Monitor your platform’s overall progress and performance
            </p>
          </div>

          {/* Stats Section */}
          <DashboardStats />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OverviewChart />
            <TopInstructorChart />
          </div>

          {/* Tables Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BestSellingCourses />
          </div>
        </main>
      </div>
    </div>
  );
}

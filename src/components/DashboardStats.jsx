import React from "react";

const stats = [
  { title: "Total Courses", value: "1,550", change: "+2.01%", changeType: "up" },
  { title: "Total Enrollments", value: "8,595", change: "+3.45%", changeType: "up" },
  { title: "Last Year Earnings", value: "$12,122", change: "-2.25%", changeType: "down" },
  { title: "Total Students", value: "22,117", change: "+4.56%", changeType: "up" },
  { title: "Total Instructors", value: "34", change: "+1.09%", changeType: "up" },
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((s) => (
        <div key={s.title} className="bg-white p-4 rounded-2xl shadow">
          <p className="text-sm text-gray-500">{s.title}</p>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-2xl font-semibold">{s.value}</h3>
            <span className={`text-sm ${s.changeType === "up" ? "text-green-500" : "text-red-500"}`}>
              {s.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

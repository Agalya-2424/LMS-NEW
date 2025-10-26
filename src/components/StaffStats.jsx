import React from "react";
import { Users, CalendarCheck2, Trophy, Clock } from "lucide-react";

export default function StaffStats() {
  const stats = [
    { title: "Total Students", value: "120", icon: <Users className="text-indigo-600" />, change: "+12%" },
    { title: "Attendance Rate", value: "95%", icon: <CalendarCheck2 className="text-green-500" />, change: "+2%" },
    { title: "Tasks Completed", value: "48", icon: <Trophy className="text-yellow-500" />, change: "+8%" },
    { title: "Avg Working Hours", value: "7.4 hrs", icon: <Clock className="text-pink-500" />, change: "-3%" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-white p-5 rounded-2xl shadow hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-medium">{item.title}</h3>
              <p className="text-2xl font-semibold mt-1">{item.value}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-full">{item.icon}</div>
          </div>
          <p className="text-xs text-green-500 mt-2">{item.change}</p>
        </div>
      ))}
    </div>
  );
}

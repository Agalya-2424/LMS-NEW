import React from "react";
import { BookOpen, CalendarCheck2, Award, Clock } from "lucide-react";

export default function StudentStats() {
  const stats = [
    { title: "Courses Enrolled", value: "5", icon: <BookOpen className="text-indigo-600" />, change: "+1 this month" },
    { title: "Attendance Rate", value: "96%", icon: <CalendarCheck2 className="text-green-500" />, change: "+2%" },
    { title: "Average Grade", value: "A-", icon: <Award className="text-yellow-500" />, change: "+5%" },
    { title: "Study Hours", value: "42 hrs", icon: <Clock className="text-pink-500" />, change: "+4 hrs" },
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

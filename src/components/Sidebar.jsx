import React from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  MessageSquare,
  Settings,
  LogOut,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const items = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Enrollment", icon: Users },
  { name: "Courses", icon: BookOpen },
  { name: "Messages", icon: MessageSquare },
  { name: "Settings", icon: Settings },
  { name: "Logout", icon: LogOut },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="text-4xl text-center font-bold text-blue-900">SkillUp</div>
      </div>

      {/* Back Button */}
      <div className="p-4 border-b">
        <button
          onClick={() => navigate(-1)} // 👈 Go back to previous page
          className="flex items-center gap-2 text-blue-900 font-medium hover:text-blue-700 transition"
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <a
              key={it.name}
              href="#"
              className="flex items-center gap-3 p-2 rounded-lg text-gray-700 hover:bg-purple-50"
            >
              <Icon size={18} />
              <span>{it.name}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

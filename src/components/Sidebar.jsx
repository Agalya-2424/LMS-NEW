// import React from "react";
// import {
//   LayoutDashboard,
//   Users,
//   BookOpen,
//   MessageSquare,
//   Settings,
//   LogOut,
//   ArrowLeft,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const items = [
//   { name: "Dashboard", icon: LayoutDashboard },
//   { name: "Enrollment", icon: Users },
//   { name: "Courses", icon: BookOpen },
//   { name: "Messages", icon: MessageSquare },
//   { name: "Settings", icon: Settings },
//   { name: "Logout", icon: LogOut },
// ];

// export default function Sidebar() {
//   const navigate = useNavigate();

//   return (
//     <aside className="w-64 bg-white border-r min-h-screen flex flex-col">
//       {/* Header */}
//       <div className="p-6 border-b">
        
//         <div className="text-4xl text-center font-bold text-blue-900">SkillUp</div>
//       </div>

//       {/* Back Button */}
//       <div className="p-4 border-b">
//         <button
//           onClick={() => navigate(-1)} // 👈 Go back to previous page
//           className="flex items-center gap-2 text-blue-900 font-medium hover:text-blue-700 transition"
//         >
//           <ArrowLeft size={18} /> Back
//         </button>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 p-4 space-y-1">
//         {items.map((it) => {
//           const Icon = it.icon;
//           return (
//             <a
//               key={it.name}
//               href="#"
//               className="flex items-center gap-3 p-2 rounded-lg text-gray-700 hover:bg-purple-50"
//             >
//               <Icon size={18} />
//               <span>{it.name}</span>
//             </a>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// }
import React from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  PlusCircle,
  ClipboardList,
  ListChecks,
  Video,
  MessageSquare,
  Settings,
  LogOut,
  ArrowLeft,
  UserCheck,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar({ role = "admin" }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Sidebar items with navigation paths
  const adminItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard/home" },
    { name: "Students", icon: Users, path: "/admin/dashboard/students" },
    { name: "Enrollment", icon: UserCheck, path: "/admin/dashboard/enrollment" },
    { name: "Courses", icon: BookOpen, path: "/admin/dashboard/courses" },
    { name: "Messages", icon: MessageSquare, path: "/admin/dashboard/messages" },
    { name: "Settings", icon: Settings, path: "/admin/dashboard/settings" },
    // { name: "Logout", icon: LogOut, path: "/login" },
  ];
  const staffItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/staff/dashboard/home" },
    { name: "Students", icon: Users, path: "/staff/dashboard/students" },
    { name: "Courses", icon: BookOpen, path: "/staff/dashboard/courses" },
    { name: "Create Course", icon: PlusCircle, path: "/staff/dashboard/create-course" },
    { name: "Assignments", icon: ClipboardList, path: "/staff/dashboard/assignments" },
    { name: "Quizzes", icon: ListChecks, path: "/staff/dashboard/quizzes" },
    { name: "Messages", icon: MessageSquare, path: "/staff/dashboard/messages" },
    { name: "Live Classes", icon: Video, path: "/staff/dashboard/live-classes" },
    { name: "Settings", icon: Settings, path: "/staff/dashboard/settings" },
    // { name: "Logout", icon: LogOut, path: "/login" },
  ];
  
  const studentItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/student/dashboard/home" },
    { name: "My Courses", icon: BookOpen, path: "/student/dashboard/courses" },
    { name: "Assignments", icon: BookOpen, path: "/student/dashboard/assignments" },
    { name: "Messages", icon: MessageSquare, path: "/student/dashboard/messages" },
    { name: "Settings", icon: Settings, path: "/student/dashboard/settings" },
    // { name: "Logout", icon: LogOut, path: "/login" },
  ];
  
  let items = adminItems;
  if (role === "staff") {
    items = staffItems;
  } else if (role === "student" || role === "user") {
    items = studentItems;
  }

  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col shadow-sm">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="text-4xl text-center font-bold text-blue-900">SkillUp</div>
      </div>

      {/* Back Button */}
      <div className="p-4 border-b">
        <button
  onClick={() => navigate("/")}
  className="flex items-center gap-2 text-blue-900 font-medium hover:text-blue-700 transition"
>
  <ArrowLeft size={18} /> Back
</button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1">
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = location.pathname === it.path; // highlight current route
          return (
            <button
              key={it.name}
              onClick={() => navigate(it.path)}
              className={`flex items-center w-full gap-3 p-2 rounded-lg text-left ${
                isActive
                  ? "bg-purple-100 text-purple-700 font-semibold"
                  : "text-gray-700 hover:bg-purple-50"
              } transition`}
            >
              <Icon size={18} />
              <span>{it.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}


import React from "react";
import { Search } from "lucide-react";

export default function Navbar2() {
  return (
    <header className="bg-white border-b">
      <div className="flex items-center justify-between px-6 py-7">
        <div className="flex items-center gap-4">
          <div className="text-lg font-semibold">Dashboard</div>
          <div className="hidden md:block text-sm text-gray-500">Overview & analytics</div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 gap-2">
            <Search size={16} />
            <input className="bg-transparent outline-none text-sm" placeholder="Search..." />
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="text-sm text-gray-600">USD</div>
            <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm">A</div>
          </div>
        </div>
      </div>
    </header>
  );
}

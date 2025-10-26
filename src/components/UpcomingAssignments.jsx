import React from "react";

export default function UpcomingAssignments() {
  const assignments = [
    { id: 1, title: "React Components", course: "Web Development", due: "Oct 28, 2025", status: "Pending" },
    { id: 2, title: "Database Project", course: "DBMS", due: "Oct 30, 2025", status: "In Progress" },
    { id: 3, title: "Networking Quiz", course: "Computer Networks", due: "Nov 2, 2025", status: "Completed" },
  ];

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="text-lg font-semibold mb-4">Upcoming Assignments</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600 border-b">
              <th className="pb-2">Title</th>
              <th className="pb-2">Course</th>
              <th className="pb-2">Due Date</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id} className="border-b last:border-0">
                <td className="py-2">{a.title}</td>
                <td>{a.course}</td>
                <td>{a.due}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      a.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : a.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React from "react";

export default function TaskTable() {
  const tasks = [
    { id: 1, name: "Prepare Lesson Plan", status: "Completed", deadline: "Oct 20, 2025" },
    { id: 2, name: "Student Evaluation", status: "In Progress", deadline: "Oct 23, 2025" },
    { id: 3, name: "Upload Course Notes", status: "Pending", deadline: "Oct 25, 2025" },
  ];

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="text-lg font-semibold mb-4">Task Overview</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600 border-b">
              <th className="pb-2">Task</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b last:border-0">
                <td className="py-2">{task.name}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      task.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : task.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {task.status}
                  </span>
                </td>
                <td>{task.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

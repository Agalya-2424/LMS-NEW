import React, { useEffect, useState } from "react";
import API from "../api";

export default function UpcomingAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        setLoading(true);
        const response = await API.get("student/assignments/");
        if (response.data && response.data.length > 0) {
          setAssignments(response.data);
        }
      } catch (error) {
        console.error("Error fetching assignments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  if (loading) {
    return (
      <div className="bg-white p-5 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-4">Upcoming Assignments</h3>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-gray-100 animate-pulse rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (assignments.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-4">Upcoming Assignments</h3>
        <p className="text-gray-500">No assignments found.</p>
      </div>
    );
  }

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
                        : a.status === "Overdue"
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600"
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

import React from "react";

const rows = [
  { name: "Starting Online Courses & Build your Skills", instructor: "Jane Doe", sales: 200, amount: "$900" },
  { name: "Deploy Career in a Short Online Course", instructor: "Mary Johnson", sales: 300, amount: "$1,500" },
  { name: "Complete Java Program Online Courses", instructor: "Linda Davis", sales: 190, amount: "$650" },
  { name: "Training and Learning Online", instructor: "Patricia Taylor", sales: 350, amount: "$1,860" },
];

export default function BestSellingCourses() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-4">Best Selling Courses</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="text-sm text-gray-500">
            <tr>
              <th className="py-2">Course Name</th>
              <th className="py-2">Instructor</th>
              <th className="py-2">Sales</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t">
                <td className="py-3">{r.name}</td>
                <td className="py-3 text-gray-600">{r.instructor}</td>
                <td className="py-3">{r.sales}</td>
                <td className="py-3">{r.amount}</td>
                <td className="py-3 text-sm text-blue-600">View</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

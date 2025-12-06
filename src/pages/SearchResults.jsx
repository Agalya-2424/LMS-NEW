import React from "react";
import { useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";


const SearchResults = () => {
  const navigate = useNavigate();

useEffect(() => {
  const token = localStorage.getItem("access");
  if (!token) {
    navigate("/login");
  }
}, [navigate]);

  const location = useLocation();
  const { results, term } = location.state || { results: [], term: "" };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-purple-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-10 mt-10">
          Search Results for:{" "}
          <span className="text-blue-600 font-semibold">"{term}"</span>
        </h2>

        {results.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No courses found 😕</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {results.map((course, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between"
              >
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-56 object-fit"
                />

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{course.category}</p>

                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-blue-900 font-bold">{course.price}</span>
                    <span className="text-gray-500 text-sm">{course.duration}</span>
                  </div>

                  <ul className="text-gray-600 mt-3 mb-4 space-y-1 text-sm">
                    <li className="before:content-['•'] before:text-blue-700 before:mr-2">
                      {course.desc}
                    </li>
                    {course.extra && (
                      <li className="before:content-['•'] before:text-blue-700 before:mr-2">
                        {course.extra}
                      </li>
                    )}
                  </ul>

                  <Link
                    to="/enroll"
                    className="bg-linear-to-r from-blue-900 to-blue-400 text-white text-center px-6 py-2 font-semibold rounded-md shadow-lg hover:scale-105 transition-transform duration-300"
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;

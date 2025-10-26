import React from "react";
import { useParams, Link } from "react-router-dom";
import { coursesData } from "./coursesData";

const CoursePage = () => {
  const { subject } = useParams();
  const courses = coursesData[subject] || [];

  const title = subject
    ? subject
        .split("-")
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ")
    : "Courses";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-10 mt-10">
          {title} Courses
        </h1>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between"
            >
              {/* Image */}
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-48 sm:h-56 md:h-60 object-fix"
              />

              {/* Content */}
              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <h2 className="text-lg font-semibold text-gray-800">
                  {course.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">{course.category}</p>

                {/* Price & Duration */}
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-blue-900 font-bold">{course.price}</span>
                  <span className="text-gray-500 text-sm">
                    {course.duration}
                  </span>
                </div>

                {/* Features or Extra Info */}
                <ul className="text-gray-600 mt-3 mb-4 space-y-1">
                  <li className="before:content-['•'] before:text-blue-700 before:mr-2">
                    {course.desc}
                  </li>
                  {course.extra && (
                    <li className="before:content-['•'] before:text-blue-700 before:mr-2">
                      {course.extra}
                    </li>
                  )}
                </ul>

                {/* Enroll Button */}
                <Link
                  to="/enroll"
                  className="mt-auto px-4 py-2 bg-blue-900 text-white rounded-xl hover:bg-indigo-700 transition text-center w-full sm:w-auto"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursePage;

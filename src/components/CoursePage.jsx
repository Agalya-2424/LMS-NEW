// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import API from "../api";
// import { useNavigate } from "react-router-dom";

// const CoursePage = () => {
//   const { subject } = useParams(); // Example: "computer-science"
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Convert slug to readable name: "computer-science" → "Computer Science"
//   const categoryName = subject
//     ? subject
//         .split("-")
//         .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
//         .join(" ")
//     : "";

//   // Fetch data from Django backend
//   // useEffect(() => {
//   //   fetch("http://127.0.0.1:8000/api/courses/")
//   //     .then((res) => res.json())
//   //     .then((data) => {
//   //       setCourses(data);
//   //       setLoading(false);
//   //     })
//   //     .catch((err) => {
//   //       console.error("Error fetching courses:", err);
//   //       setLoading(false);
//   //     });
//   // }, []);
//   useEffect(() => {
//   API.get("courses/")
//     .then(res => {
//       setCourses(res.data);
//       setLoading(false);
//     })
//     .catch(err => {
//       console.error("Error fetching courses:", err);
//       setLoading(false);
//     });
// }, []);


//   // Filter by category name (if exists)
//   const filteredCourses = categoryName
//     ? courses.filter(
//         (c) => c.category?.name?.toLowerCase() === categoryName.toLowerCase()
//       )
//     : courses;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-6">
//       <div className="max-w-7xl mx-auto">
//         {/* =========================
//             PAGE HEADING
//         ========================== */}
//         <h1 className="text-4xl font-bold text-center text-blue-900 mb-10 mt-10">
//           {categoryName || "All"} Courses
//         </h1>

//         {/* =========================
//             DJANGO BACKEND COURSES
//         ========================== */}
//         {loading ? (
//           <p className="text-center text-gray-600">Loading courses...</p>
//         ) : filteredCourses.length === 0 ? (
//           <p className="text-center text-gray-500">
//             WELCOME TO OUR COURSE PAGE,BEFORE GETTING IN JUT LOGIN!!!!.
//           </p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//             {filteredCourses.map((course) => (
//               <div
//                 key={course.id}
//                 className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between"
//               >
//                 {/* Image */}
//                 {course.image ? (
//                   <img
//                     src={course.image}
//                     alt={course.title}
//                     className="w-full h-48 sm:h-56 md:h-60 object-fix"
//                   />
//                 ) : (
//                   <div className="w-full h-48 flex items-center justify-center bg-gray-200 text-gray-400">
//                     No Image
//                   </div>
//                 )}

//                 {/* Content */}
//                 <div className="p-5 flex flex-col flex-1 justify-between">
//                   <div>
//                     <h2 className="text-lg font-semibold text-gray-800">
//                       {course.title}
//                     </h2>
//                     <p className="text-sm text-gray-500 mt-1">
//                       {course.category?.name || "Uncategorized"}
//                     </p>

//                     {/* Price & Duration */}
//                     <div className="mt-2 flex justify-between items-center">
//                       <span className="text-blue-900 font-bold">
//                         ₹{course.price}
//                       </span>
//                       <span className="text-gray-500 text-sm">
//                         {course.duration || "Self-paced"}
//                       </span>
//                     </div>

//                     {/* Description */}
//                     <p className="text-gray-600 mt-3 mb-4">
//                       {course.description}
//                     </p>
//                   </div>

//                   {/* Enroll Button */}
//                   <Link
//                     to="/enroll"
//                     className="block bg-gradient-to-r from-blue-900 to-blue-400 text-white text-center px-6 py-2 font-semibold shadow-lg hover:scale-105 transition-transform duration-300 rounded-lg mt-auto"
//                   >
//                     Enroll Now
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CoursePage;

import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../api";

const CoursePage = () => {
  const { subject } = useParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔒 Redirect user to login if not logged in
  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login"); // Redirect to login page
    }
  }, [navigate]);

  // Convert slug to readable name
  const categoryName = subject
    ? subject
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : "";

  // Fetch courses from Django backend
  useEffect(() => {
    API.get("courses/")
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setLoading(false);
      });
  }, []);

  // Filter by category
  const filteredCourses = categoryName
    ? courses.filter(
        (c) => c.category?.name?.toLowerCase() === categoryName.toLowerCase()
      )
    : courses;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-10 mt-10">
          {categoryName || "All"} Courses
        </h1>

        {/* Course List */}
        {loading ? (
          <p className="text-center text-gray-600">Loading courses...</p>
        ) : filteredCourses.length === 0 ? (
          <p className="text-center text-gray-500">
            No courses found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between"
              >
                {/* Course Image */}
                {course.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 sm:h-56 md:h-60 object-fit"
                  />
                ) : (
                  <div className="w-full h-48 flex items-center justify-center bg-gray-200 text-gray-400">
                    No Image
                  </div>
                )}

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      {course.title}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {course.category?.name || "Uncategorized"}
                    </p>

                    {/* Price & Duration */}
                    <div className="mt-2 flex justify-between items-center">
                      <span className="text-blue-900 font-bold">
                        ₹{course.price}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {course.duration || "Self-paced"}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 mt-3 mb-4">
                      {course.description}
                    </p>
                  </div>

                  {/* Enroll Button */}
                  <Link
                    to="/enroll"
                    className="block bg-gradient-to-r from-blue-900 to-blue-400 text-white text-center px-6 py-2 font-semibold shadow-lg hover:scale-105 transition-transform duration-300 rounded-lg mt-auto"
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

export default CoursePage;





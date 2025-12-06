// import React from "react";
// import { BookOpen, Award, Laptop } from "lucide-react"; // icons
// import { Link } from "react-router-dom";

// const PopularCourses = () => {
//   return (
//     <section className="py-10 bg-white">
//       <div className="container mx-auto px-4 sm:px-6">
//         <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-900 mb-8 sm:mb-10">
//           Popular Courses
//         </h2>

//         <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {/* Card 1 */}
//           <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 text-center border border-gray-100">
//             <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 mx-auto flex items-center justify-center rounded-full mb-4 sm:mb-6">
//               <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-blue-900" />
//             </div>
//             <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
//               Web Development
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
//               Learn HTML, CSS, JavaScript and modern frameworks to build
//               interactive websites.
//             </p>
//             <Link to="/course">
//               <button className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 transition cursor-pointer w-full sm:w-auto">
//                 View Course
//               </button>
//             </Link>
//           </div>

//           {/* Card 2 */}
//           <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 text-center border border-gray-100">
//             <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 mx-auto flex items-center justify-center rounded-full mb-4 sm:mb-6">
//               <Laptop className="w-7 h-7 sm:w-8 sm:h-8 text-blue-900" />
//             </div>
//             <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
//               Data Science
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
//               Master Python, Machine Learning, and AI techniques with hands-on
//               projects.
//             </p>
//             <Link to="/course">
//               <button className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 transition cursor-pointer w-full sm:w-auto">
//                 View Course
//               </button>
//             </Link>
//           </div>

//           {/* Card 3 */}
//           <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 text-center border border-gray-100">
//             <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 mx-auto flex items-center justify-center rounded-full mb-4 sm:mb-6">
//               <Award className="w-7 h-7 sm:w-8 sm:h-8 text-blue-900" />
//             </div>
//             <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
//               Digital Marketing
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
//               Explore SEO, social media, and branding strategies to grow
//               businesses online.
//             </p>
//             <Link to="/course">
//               <button className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 transition cursor-pointer w-full sm:w-auto">
//                 View Course
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PopularCourses;
import React from "react";
import { BookOpen, Award, Laptop } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const PopularCourses = () => {
  const navigate = useNavigate();

  // Function to handle login check
  const handleViewCourse = () => {
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login"); // Redirect to login if no token
    } else {
      navigate("/course"); // User logged in → go to course page
    }
  };

  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-900 mb-8 sm:mb-10">
          Popular Courses
        </h2>

        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {/* Card 1 */}
          <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 text-center border border-gray-100">
            <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 mx-auto flex items-center justify-center rounded-full mb-4 sm:mb-6">
              <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-blue-900" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Web Development
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
              Learn HTML, CSS, JavaScript and modern frameworks to build interactive websites.
            </p>
            <button
              onClick={handleViewCourse}
              className="bg-linear-to-r from-blue-900 to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 transition cursor-pointer w-full sm:w-auto"
            >
              View Course
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 text-center border border-gray-100">
            <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 mx-auto flex items-center justify-center rounded-full mb-4 sm:mb-6">
              <Laptop className="w-7 h-7 sm:w-8 sm:h-8 text-blue-900" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Data Science
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
              Master Python, Machine Learning, and AI techniques with hands-on projects.
            </p>
            <button
              onClick={handleViewCourse}
              className="bg-linear-to-r from-blue-900 to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 transition cursor-pointer w-full sm:w-auto"
            >
              View Course
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 text-center border border-gray-100">
            <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 mx-auto flex items-center justify-center rounded-full mb-4 sm:mb-6">
              <Award className="w-7 h-7 sm:w-8 sm:h-8 text-blue-900" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Digital Marketing
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
              Explore SEO, social media, and branding strategies to grow businesses online.
            </p>
            <button
              onClick={handleViewCourse}
              className="bg-linear-to-r from-blue-900 to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 transition cursor-pointer w-full sm:w-auto"
            >
              View Course
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;

// import React from "react";
// import { Link } from "react-router-dom";

// import story1 from "../assets/story1.png";
// import story2 from "../assets/story2.png";
// import story3 from "../assets/story3.png";

// const successStories = [
//   {
//     id: 1,
//     name: "Ravi Kumar",
//     title: "Full Stack Developer",
//     description:
//       "Thanks to this LMS, I completed multiple courses and landed my dream job as a Full Stack Developer. The platform made learning so easy and interactive!",
//     image: story1,
//   },
//   {
//     id: 2,
//     name: "Anjali Sharma",
//     title: "Data Analyst",
//     description:
//       "The structured courses and quizzes helped me gain the necessary skills to become a certified Data Analyst. Highly recommended!",
//     image: story2,
//   },
//   {
//     id: 3,
//     name: "Suresh Reddy",
//     title: "UI/UX Designer",
//     description:
//       "The hands-on projects and mentorship helped me build a strong portfolio. Now I work at a top design firm!",
//     image: story3,
//   },
// ];

// const SuccessStories = () => {
//   return (
//     <div className="min-h-screen bg-blue-50 py-16 px-6 md:px-16 mt-10">
//       <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
//         Our Success Stories
//       </h2>

//       {/* Responsive grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//         {successStories.map((story) => (
//           <div
//             key={story.id}
//             className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform"
//           >
//             <img
//               src={story.image}
//               alt={story.name}
//               className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain mb-4"
//             />
//             <h3 className="text-lg sm:text-xl font-semibold text-blue-900">{story.name}</h3>
//             <p className="text-blue-700 italic mb-4">{story.title}</p>
//             <p className="text-gray-600 text-sm sm:text-base">{story.description}</p>
//           </div>
//         ))}
//       </div>

//       <div className="mt-16 text-center px-4 sm:px-0">
//         <h3 className="text-2xl sm:text-3xl font-semibold text-blue-900 mb-4">
//           Ready to start your success story?
//         </h3>
//         <p className="text-gray-700 mb-6 text-sm sm:text-base">
//           Join thousands of learners who have transformed their careers.
//         </p>
//         <Link
//           to="/course"
//                       className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-300"

//         >
//           Enroll Now
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default SuccessStories;
import React from "react";
import { Link, useNavigate } from "react-router-dom";

import story1 from "../assets/story1.png";
import story2 from "../assets/story2.png";
import story3 from "../assets/story3.png";

const successStories = [
  {
    id: 1,
    name: "Ravi Kumar",
    title: "Full Stack Developer",
    description:
      "Thanks to this LMS, I completed multiple courses and landed my dream job as a Full Stack Developer. The platform made learning so easy and interactive!",
    image: story1,
  },
  {
    id: 2,
    name: "Anjali Sharma",
    title: "Data Analyst",
    description:
      "The structured courses and quizzes helped me gain the necessary skills to become a certified Data Analyst. Highly recommended!",
    image: story2,
  },
  {
    id: 3,
    name: "Suresh Reddy",
    title: "UI/UX Designer",
    description:
      "The hands-on projects and mentorship helped me build a strong portfolio. Now I work at a top design firm!",
    image: story3,
  },
];

const SuccessStories = () => {
  const navigate = useNavigate();

  const handleEnrollClick = () => {
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login"); // not logged in → login page
    } else {
      navigate("/course"); // logged in → course page
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 py-16 px-6 md:px-16 mt-10">
      <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
        Our Success Stories
      </h2>

      {/* Responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {successStories.map((story) => (
          <div
            key={story.id}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform"
          >
            <img
              src={story.image}
              alt={story.name}
              className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain mb-4"
            />
            <h3 className="text-lg sm:text-xl font-semibold text-blue-900">
              {story.name}
            </h3>
            <p className="text-blue-700 italic mb-4">{story.title}</p>
            <p className="text-gray-600 text-sm sm:text-base">
              {story.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center px-4 sm:px-0">
        <h3 className="text-2xl sm:text-3xl font-semibold text-blue-900 mb-4">
          Ready to start your success story?
        </h3>
        <p className="text-gray-700 mb-6 text-sm sm:text-base">
          Join thousands of learners who have transformed their careers.
        </p>

        <button
          onClick={handleEnrollClick}
          className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Enroll Now
        </button>
      </div>
    </div>
  );
};

export default SuccessStories;


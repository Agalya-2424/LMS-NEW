import React from "react";
import { Link } from "react-router-dom";
import htmlImg from "../assets/html-css.jpg";
import jsImg from "../assets/javascript.jpg";
import analyticsImg from "../assets/analytics.jpg";
import marketingImg from "../assets/marketing.jpg";
import deepImg from "../assets/deep-learning.jpg";
import mlImg from "../assets/ml.jpg";
import uxImg from "../assets/ux.jpg";
import figmaImg from "../assets/figma.jpg";
import frenchImg from "../assets/french.jpg";
import germanImg from "../assets/german.jpg";
import socialImg from "../assets/social.jpg";
import emailImg from "../assets/email.jpg";
import cvImg from "../assets/cv.jpg";
import illustratorImg from "../assets/illustrator.jpg";
import nodeImg from "../assets/node.jpg";


const courses = [
  {
    id: 1,
    title: "HTML & CSS",
    category: "computer-science",
    price: "₹499",
    duration: "15 days",
    features: ["10 Lessons", "Certificate", "Quizzes"],
    image: htmlImg,
  },
  {
    id: 2,
    title: "JavaScript Basics",
    category: "computer-science",
    price: "₹699",
    duration: "20 days",
    features: ["15 Lessons", "Projects", "Certificate"],
    image: jsImg,
  },
  {
    id: 3,
    title: "Business Analytics",
    category: "Business",
    price: "₹599",
    duration: "15 days",
    features: ["12 Lessons", "Hands-on Projects", "Certificate"],
    image: analyticsImg,
  },
  {
    id: 4,
    title: "Marketing Fundamentals",
    category: "Business",
    price: "₹799",
    duration: "20 days",
    features: ["10 Lessons", "Case Studies", "Certificate"],
    image: marketingImg,
  },
  {
    id: 5,
    title: "Deep Learning",
    category: "Ai & ML",
    price: "₹899",
    duration: "25 days",
    features: ["8 Lessons", "Certificate", "Interactive Exercises"],
    image: deepImg,
  },
  {
    id: 6,
    title: "Machine Learning Basics",
    category: "AI & ML",
    price: "₹799",
    duration: "20 days",
    features: ["14 Lessons", "Projects", "Certificate"],
    image: mlImg,
  },
  {
    id: 7,
    title: "UX Principles",
    category: "Design",
    price: "₹699",
    duration: "15 days",
    features: ["12 Lessons", "Projects", "Certificate"],
    image: uxImg,
  },
  {
    id: 8,
    title: "Digital Marketing",
    category: "Marketing",
    price: "₹25,500",
    duration: "5 weeks",              
    features: ["10 Lessons", "Certificate", "Campaign Projects"],
    image: figmaImg,
  },
  {
    id: 9,
    title: "French Language",
    category: "Language",
    price: "₹599",
    duration: "15 days",
    features: ["12 Lessons", "Projects", "Certificate"],
    image: frenchImg,
  },
  {
    id: 10,
    title: "German Language",
    category: "Language",
    price: "₹599",
    duration: "15 days",
    features: ["15 Lessons", "Labs", "Certificate"],
    image: germanImg,
  },
  {
    id: 11,
    title: "Social Media Marketing",
    category: "Marketing",
    price: "₹599",
    duration: "15 days",
    features: ["12 Lessons", "Projects", "Certificate"],
    image: socialImg,
  },
  {
    id: 12,
    title: "Email Marketing",
    category: "Marketing",
    price: "₹699",
    duration: "18 days",
    features: ["12 Lessons", "Portfolio Projects", "Certificate"],
    image: emailImg,
  },
  {
    id: 13,
    title: "Computer Vision",
    category:"ai-ml",
    price: "₹899",
    duration: "22 days",
    features: ["10 Lessons", "Certificate", "Interactive Exercises"],
    image:cvImg,
  },
  {
    id: 14,
    title: "Adobe Illustrator",
    category: "Design",
    price: "₹799",
    duration: "20 days",
    features: ["12 Lessons", "Case Studies", "Certificate"],
    image: illustratorImg,
  },
  {
    id: 15,
    title: "Node JS",
    category: "computer-science",
    price: "₹899",
    duration: "22 days",
    features: ["10 Lessons", "Projects", "Certificate"],
    image: nodeImg,
  },
];

const CoursesPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center text-indigo-700 mb-10 mt-10">
          Explore Our Courses
        </h1>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between"
            >
              {/* Image */}
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 sm:h-56 md:h-60 object-fit"
              />
              {/* Content */}
              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <h2 className="text-lg font-semibold text-gray-800">
                  {course.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">{course.category}</p>

                {/* Price & Duration */}
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-blue-700 font-bold">{course.price}</span>
                  <span className="text-gray-500 text-sm">{course.duration}</span>
                </div>

                {/* Features */}
                <ul className="text-gray-600 mt-3 mb-4 space-y-1">
                  {course.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="before:content-['•'] before:text-blue-700 before:mr-2"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Enroll Button */}
                <Link
                  to="/enroll"
                  className="mt-auto px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition text-center w-full sm:w-auto"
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

export default CoursesPage;

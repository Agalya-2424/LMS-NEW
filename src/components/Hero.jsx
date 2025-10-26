import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="pt-28 bg-gray-50 mb-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="src/assets/girl2.jpg"
            alt="Student"
            className="rounded-lg shadow-lg w-[95%] sm:w-[85%] md:w-[80%] h-[250px] sm:h-[380px] md:h-[480px] object-cover"
          />
        </div>

        {/* Right Side - Text */}
        <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-snug">
            The Learning Management System <br className="hidden sm:block" />
            for easier teaching and better learning
          </h2>
          <p className="text-gray-600 font-mono text-base sm:text-lg mb-6 px-2 sm:px-0">
            Designed in collaboration with educators, SkillUp is the learning
            management system (LMS) that saves instructors time, empowers
            student choice, and promotes continuous improvement for all.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4">
            <button className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium w-full sm:w-auto">
              Request a Demo
            </button>
            <Link
              to="/course"
              className="border-2 border-blue-900 text-blue-900 hover:bg-blue-50 px-6 py-3 rounded-md font-medium w-full sm:w-auto"
            >
              View Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { coursesData } from "./coursesData";

const Hero = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // Flatten all courses into one array
  const allCourses = Object.values(coursesData).flat();

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Filter suggestions
    if (value.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = allCourses.filter((course) =>
        course.title.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // show only top 5
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const matched = allCourses.filter((course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (matched.length > 0) {
      navigate("/search", { state: { results: matched, term: searchTerm } });
    } else {
      alert("No matching courses found 😅");
    }
  };

  const handleSuggestionClick = (title) => {
    setSearchTerm(title);
    setSuggestions([]);
    const matched = allCourses.filter((course) =>
      course.title.toLowerCase().includes(title.toLowerCase())
    );
    navigate("/search", { state: { results: matched, term: title } });
  };

  return (
    <section className="pt-28 bg-gray-50 mb-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="src/assets/girl4.jpg"
            alt="Student"
            className="rounded-lg shadow-lg w-[95%] sm:w-[80%] md:w-[80%] h-[250px] sm:h-[400px] md:h-[480px] object-fix"
          />
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12 text-center md:text-left relative">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-700 mb-6 leading-snug">
            <span className=" block font-serif text-blue-900 text-5xl font-bold mt-8">
              The Learning Management System
            </span>
            <br className="hidden" />
            for easier teaching and better learning
          </h2>
          <p className="text-gray-600 font-mono text-base sm:text-lg mb-6 px-2 sm:px-0">
            Designed in collaboration with educators, SkillUp is the learning
            management system (LMS) that saves instructors time, empowers
            student choice, and promotes continuous improvement for all.
          </p>

          {/* Search Box */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-center mt-6 gap-3 justify-center lg:justify-start relative"
          >
            <input
              type="search"
              placeholder="Search courses"
              value={searchTerm}
              onChange={handleChange}
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-300 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-linear-to-r from-blue-900 to-blue-400 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Search
            </button>

            {/* Suggestions dropdown */}
            {suggestions.length > 0 && (
              <ul className="absolute top-16 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-md z-10 max-h-48 overflow-y-auto">
                {suggestions.map((s, index) => (
                  <li
                    key={index}
                    onClick={() => handleSuggestionClick(s.title)}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer text-left"
                  >
                    {s.title}
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dashboardDropdown, setDashboardDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const dashboardRef = useRef(null);

  const courses = [
    { name: "Computer Science", path: "/course/computer-science" },
    { name: "Business", path: "/course/business" },
    { name: "AI & ML", path: "/course/ai-ml" },
    { name: "Design", path: "/course/design" },
    { name: "Language", path: "/course/language" },
    { name: "Marketing", path: "/course/marketing" },
  ];

  // 🚀 Dashboard roles (you can connect to your auth system later)
  const dashboards = [
    { name: "Admin Dashboard", path: "/admin/dashboard" },
    { name: "Staff Dashboard", path: "/staff/dashboard" },
    { name: "Student Dashboard", path: "/student/dashboard" },
  ];

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        (dropdownRef.current && !dropdownRef.current.contains(event.target)) &&
        (dashboardRef.current && !dashboardRef.current.contains(event.target))
      ) {
        setDropdownOpen(false);
        setDashboardDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo + Brand */}
        <div className="flex items-center space-x-2">
          <div className="h-10 w-10 flex items-center justify-center overflow-hidden">
            <img
              src={logo}
              alt="SkillUp Logo"
              className="h-11 w-9 object-contain"
            />
          </div>
          <Link to="/" className="text-2xl font-bold text-blue-900">
            SkillUp
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-gray-600 font-medium relative">
          <li>
            <Link to="/about" className="hover:text-blue-900">
              About Us
            </Link>
          </li>

          {/* Courses Dropdown */}
          <li className="relative" ref={dropdownRef}>
            <span
              className="hover:text-blue-900 cursor-pointer flex items-center gap-1 select-none"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              Courses
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </span>

            <ul
              className={`absolute left-0 top-8 bg-white shadow-lg rounded-md w-48 py-2 z-50 overflow-hidden transition-all duration-300 ease-in-out ${
                dropdownOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {courses.map((course) => (
                <li key={course.path}>
                  <Link
                    to={course.path}
                    className="block px-4 py-2 hover:bg-blue-100 text-blue-900"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li>
            <Link to="/success" className="hover:text-blue-900 cursor-pointer">
              Success Stories
            </Link>
          </li>
          <li>
            <Link to="/resources" className="hover:text-blue-900 cursor-pointer">
              Resources
            </Link>
          </li>

          {/* Dashboard Dropdown */}
          <li className="relative" ref={dashboardRef}>
            <span
              className="hover:text-blue-900 cursor-pointer flex items-center gap-1 select-none"
              onClick={() => setDashboardDropdown(!dashboardDropdown)}
            >
              Dashboard
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform duration-300 ${
                  dashboardDropdown ? "rotate-180" : "rotate-0"
                }`}
              />
            </span>

            <ul
              className={`absolute left-0 top-8 bg-white shadow-lg rounded-md w-52 py-2 z-50 overflow-hidden transition-all duration-300 ease-in-out ${
                dashboardDropdown ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {dashboards.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="block px-4 py-2 hover:bg-blue-100 text-blue-900"
                    onClick={() => setDashboardDropdown(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/login" className="text-sm text-blue-900 font-medium">
            Login
          </Link>
          <Link
            to="/contact"
            className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition font-medium"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg z-50">
          <ul className="flex flex-col space-y-4 p-4 text-gray-700 font-medium">
            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About Us
              </Link>
            </li>

            {/* Mobile Courses */}
            <li>
              <details>
                <summary className="cursor-pointer flex justify-between items-center">
                  Courses <FontAwesomeIcon icon={faChevronDown} />
                </summary>
                <ul className="pl-4 mt-2 space-y-1">
                  {courses.map((course) => (
                    <li key={course.path}>
                      <Link to={course.path} onClick={() => setMenuOpen(false)}>
                        {course.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>

            {/* Mobile Dashboard Dropdown */}
            <li>
              <details>
                <summary className="cursor-pointer flex justify-between items-center">
                  Dashboard <FontAwesomeIcon icon={faChevronDown} />
                </summary>
                <ul className="pl-4 mt-2 space-y-1">
                  {dashboards.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} onClick={() => setMenuOpen(false)}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>

            <li>
              <Link to="/success" onClick={() => setMenuOpen(false)}>
                Success Stories
              </Link>
            </li>
            <li>
              <Link to="/resources" onClick={() => setMenuOpen(false)}>
                Resources
              </Link>
            </li>
            <li>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition font-medium inline-block"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
// import logo from "../assets/logo5.png";
// import API from "../api";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [dashboardDropdown, setDashboardDropdown] = useState(false);
//   const [userRole, setUserRole] = useState(
//     localStorage.getItem("userRole") || ""
//   );
//   const [userName, setUserName] = useState(
//     localStorage.getItem("username") || ""
//   );
//   const [loadingRole, setLoadingRole] = useState(false);
//   const navigate = useNavigate();
//   const dropdownRef = useRef(null);
//   const dashboardRef = useRef(null);

//   const courses = [
//     { name: "Computer Science", path: "/course/computer-science" },
//     { name: "Business", path: "/course/business" },
//     { name: "AI & ML", path: "/course/ai-ml" },
//     { name: "Design", path: "/course/design" },
//     { name: "Language", path: "/course/language" },
//     { name: "Marketing", path: "/course/marketing" },
//   ];

//   const token =
//     localStorage.getItem("access") || localStorage.getItem("token") || "";

//   const dashboardLinks = useMemo(() => {
//     const role = (userRole || "").toLowerCase();

//     // If not logged in → hide dashboard completely
//     if (!token) return [];

//     if (role === "admin") {
//       return [{ name: "Admin Dashboard", path: "/admin/dashboard/home" }];
//     }
//     if (role === "staff") {
//       return [{ name: "Staff Dashboard", path: "/staff/dashboard" }];
//     }
//     if (role === "student" || role === "user") {
//       return [{ name: "Student Dashboard", path: "/student/dashboard" }];
//     }
//     return [];
//   }, [userRole, token]);

//   const primaryDashboardLink = dashboardLinks[0]?.path || "";

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target) &&
//         dashboardRef.current &&
//         !dashboardRef.current.contains(event.target)
//       ) {
//         setDropdownOpen(false);
//         setDashboardDropdown(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     const fetchRole = async () => {
//       if (!token) {
//         setUserRole("");
//         setUserName("");
//         return;
//       }
//       try {
//         setLoadingRole(true);
//         const { data } = await API.get("user/role/");
//         const normalizedRole =
//           data.role === "user" ? "student" : data.role || "";
//         setUserRole(normalizedRole);
//         setUserName(data.username || "");
//         localStorage.setItem("userRole", normalizedRole);
//         if (data.username) {
//           localStorage.setItem("username", data.username);
//         }
//       } catch (error) {
//         console.error("Failed to fetch user role:", error);
//       } finally {
//         setLoadingRole(false);
//       }
//     };

//     fetchRole();
//   }, [token]);

//   useEffect(() => {
//     const handleStorage = () => {
//       setUserRole(localStorage.getItem("userRole") || "");
//       setUserName(localStorage.getItem("username") || "");
//     };
//     window.addEventListener("storage", handleStorage);
//     return () => window.removeEventListener("storage", handleStorage);
//   }, []);

//   const handleDashboardClick = () => {
//     if (primaryDashboardLink) {
//       navigate(primaryDashboardLink);
//     }
//   };

//   return (
//     <nav className="bg-gradient-to-r from-blue-100 to-blue-100 shadow-md fixed w-full top-0 left-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex justify-between items-center">
        
//         {/* Logo */}
//         <div className="flex items-center space-x-2">
//           <img src={logo} alt="SkillUp Logo" className="h-10 w-10 object-contain" />
//           <Link to="/" className="text-2xl font-bold text-blue-900">
//             SkillUp
//           </Link>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-8 text-gray-700 font-medium items-center">
//           <li>
//             <Link to="/about" className="hover:text-blue-900 transition-colors">About Us</Link>
//           </li>

//           {/* Courses Dropdown */}
//           <li className="relative" ref={dropdownRef}>
//             <button
//               onClick={() => setDropdownOpen(!dropdownOpen)}
//               className="flex items-center gap-1 hover:text-blue-900"
//             >
//               Courses
//               <FontAwesomeIcon
//                 icon={faChevronDown}
//                 className={`transition-transform duration-300 ${
//                   dropdownOpen ? "rotate-180" : "rotate-0"
//                 }`}
//               />
//             </button>

//             <ul
//               className={`absolute left-0 mt-2 bg-white shadow-lg rounded-md w-48 py-2 overflow-hidden transform transition-all duration-300 ${
//                 dropdownOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
//               }`}
//             >
//               {courses.map((course) => (
//                 <li key={course.path}>
//                   <Link
//                     to={course.path}
//                     className="block px-4 py-2 hover:bg-blue-100 text-blue-900"
//                     onClick={() => setDropdownOpen(false)}
//                   >
//                     {course.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </li>

//           <li><Link to="/success" className="hover:text-blue-900">Success Stories</Link></li>
//           <li><Link to="/resources" className="hover:text-blue-900">Resources</Link></li>

//           {/* DASHBOARD — show only if logged in */}
//           {token && dashboardLinks.length > 0 && (
//             <>
//               {dashboardLinks.length === 1 ? (
//                 <li>
//                   <button
//                     onClick={handleDashboardClick}
//                     className="flex items-center gap-1 hover:text-blue-900"
//                   >
//                     {dashboardLinks[0].name}
//                   </button>
//                 </li>
//               ) : (
//                 <li className="relative" ref={dashboardRef}>
//                   <button
//                     onClick={() => setDashboardDropdown(!dashboardDropdown)}
//                     className="flex items-center gap-1 hover:text-blue-900"
//                   >
//                     Dashboard
//                     <FontAwesomeIcon
//                       icon={faChevronDown}
//                       className={`transition-transform duration-300 ${
//                         dashboardDropdown ? "rotate-180" : "rotate-0"
//                       }`}
//                     />
//                   </button>

//                   <ul
//                     className={`absolute left-0 mt-2 bg-white shadow-lg rounded-md w-52 py-2 overflow-hidden transform transition-all duration-300 ${
//                       dashboardDropdown
//                         ? "opacity-100 scale-100"
//                         : "opacity-0 scale-95 pointer-events-none"
//                     }`}
//                   >
//                     {dashboardLinks.map((item) => (
//                       <li key={item.path}>
//                         <Link
//                           to={item.path}
//                           className="block px-4 py-2 hover:bg-blue-100 text-blue-900"
//                           onClick={() => setDashboardDropdown(false)}
//                         >
//                           {item.name}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </li>
//               )}
//             </>
//           )}
//         </ul>

//         {/* Desktop Right Section */}
//         <div className="hidden md:flex items-center space-x-5">
//           {token ? (
//             <>
//               <span className="font-medium text-blue-900">
//                 {loadingRole ? "Loading..." : `Hello , ${userName || "User"}`}
//               </span>

//               <button
//                 onClick={() => {
//                   localStorage.clear();
//                   setUserRole("");
//                   setUserName("");
//                   navigate("/login");
//                 }}
//                 className="text-gray-600 hover:text-blue-900 font-medium"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="text-gray-600 hover:text-blue-900">Login</Link>
//               <Link to="/register" className="text-gray-600 hover:text-blue-900">Register</Link>
//             </>
//           )}

//           <Link
//             to="/contact"
//             className="bg-gradient-to-r from-blue-900 to-blue-400 text-white px-5 py-2 font-semibold shadow-md"
//           >
//             Contact Us
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-3xl text-blue-900"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? "✕" : "☰"}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       <div
//         className={`md:hidden bg-white border-t shadow-md transition-all overflow-hidden ${
//           menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <ul className="flex flex-col space-y-4 p-5 text-gray-700 font-medium">
//           <li><Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>

//           <li>
//             <details>
//               <summary className="cursor-pointer flex justify-between items-center">
//                 Courses <FontAwesomeIcon icon={faChevronDown} />
//               </summary>
//               <ul className="pl-4 mt-2 space-y-2">
//                 {courses.map((course) => (
//                   <li key={course.path}>
//                     <Link to={course.path} onClick={() => setMenuOpen(false)}>
//                       {course.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </details>
//           </li>

//           {/* Mobile Dashboard → show only if logged in */}
//           {token && dashboardLinks.length > 0 && (
//             <>
//               {dashboardLinks.length > 1 ? (
//                 <li>
//                   <details>
//                     <summary className="cursor-pointer flex justify-between items-center">
//                       Dashboard <FontAwesomeIcon icon={faChevronDown} />
//                     </summary>
//                     <ul className="pl-4 mt-2 space-y-2">
//                       {dashboardLinks.map((item) => (
//                         <li key={item.path}>
//                           <Link to={item.path} onClick={() => setMenuOpen(false)}>
//                             {item.name}
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   </details>
//                 </li>
//               ) : (
//                 <li>
//                   <button
//                     onClick={() => {
//                       setMenuOpen(false);
//                       navigate(dashboardLinks[0].path);
//                     }}
//                     className="w-full text-left"
//                   >
//                     {dashboardLinks[0].name}
//                   </button>
//                 </li>
//               )}
//             </>
//           )}

//           <li><Link to="/success" onClick={() => setMenuOpen(false)}>Success Stories</Link></li>
//           <li><Link to="/resources" onClick={() => setMenuOpen(false)}>Resources</Link></li>

//           {!token && (
//             <>
//               <li><Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link></li>
//               <li><Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link></li>
//             </>
//           )}

//           <li>
//             <Link
//               to="/contact"
//               className="bg-gradient-to-r from-blue-900 to-blue-400 text-white px-5 py-2 rounded-full font-semibold"
//               onClick={() => setMenuOpen(false)}
//             >
//               Contact Us
//             </Link>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo5.png";
import API from "../api";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dashboardDropdown, setDashboardDropdown] = useState(false);
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole") || "");
  const [userName, setUserName] = useState(localStorage.getItem("username") || "");
  const [loadingRole, setLoadingRole] = useState(false);
  const navigate = useNavigate();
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

  const token =
    localStorage.getItem("access") || localStorage.getItem("token") || "";

  const dashboardLinks = useMemo(() => {
    const role = (userRole || "").toLowerCase();

    if (!token) return [];

    if (role === "admin") {
      return [{ name: "Admin Dashboard", path: "/admin/dashboard/home" }];
    }
    if (role === "staff") {
      return [{ name: "Staff Dashboard", path: "/staff/dashboard" }];
    }
    if (role === "student" || role === "user") {
      return [{ name: "Student Dashboard", path: "/student/dashboard" }];
    }
    return [];
  }, [userRole, token]);

  const primaryDashboardLink = dashboardLinks[0]?.path || "";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        dashboardRef.current &&
        !dashboardRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
        setDashboardDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchRole = async () => {
      if (!token) {
        setUserRole("");
        setUserName("");
        return;
      }
      try {
        setLoadingRole(true);
        const { data } = await API.get("user/role/");
        const normalizedRole =
          data.role === "user" ? "student" : data.role || "";
        setUserRole(normalizedRole);
        setUserName(data.username || "");
        localStorage.setItem("userRole", normalizedRole);
        if (data.username) {
          localStorage.setItem("username", data.username);
        }
      } catch (error) {
        console.error("Failed to fetch user role:", error);
      } finally {
        setLoadingRole(false);
      }
    };

    fetchRole();
  }, [token]);

  useEffect(() => {
    const handleStorage = () => {
      setUserRole(localStorage.getItem("userRole") || "");
      setUserName(localStorage.getItem("username") || "");
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleDashboardClick = () => {
    if (primaryDashboardLink) {
      navigate(primaryDashboardLink);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-blue-100 to-blue-100 shadow-md fixed w-full top-0 left-0 z-50">
      <div
        className="
        max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-10
        py-3
        flex items-center justify-between
        flex-wrap
      "
      >
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="SkillUp Logo" className="h-10 w-10 object-contain" />
          <Link to="/" className="text-2xl font-bold text-blue-900">
            SkillUp
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 lg:space-x-8 text-gray-700 font-medium items-center">
          <li>
            <Link to="/about" className="hover:text-blue-900 transition-colors">
              About Us
            </Link>
          </li>

          {/* Courses Dropdown */}
          <li className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 hover:text-blue-900"
            >
              Courses
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            <ul
              className={`absolute left-0 mt-2 bg-white shadow-lg rounded-md w-48 py-2 overflow-hidden transform transition-all duration-300 ${
                dropdownOpen
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95 pointer-events-none"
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
            <Link to="/success" className="hover:text-blue-900">
              Success Stories
            </Link>
          </li>
          <li>
            <Link to="/resources" className="hover:text-blue-900">
              Resources
            </Link>
          </li>

          {/* Dashboard */}
          {token && dashboardLinks.length > 0 && (
            <>
              {dashboardLinks.length === 1 ? (
                <li>
                  <button
                    onClick={handleDashboardClick}
                    className="flex items-center gap-1 hover:text-blue-900"
                  >
                    {dashboardLinks[0].name}
                  </button>
                </li>
              ) : (
                <li className="relative" ref={dashboardRef}>
                  <button
                    onClick={() => setDashboardDropdown(!dashboardDropdown)}
                    className="flex items-center gap-1 hover:text-blue-900"
                  >
                    Dashboard
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`transition-transform duration-300 ${
                        dashboardDropdown ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>

                  <ul
                    className={`absolute left-0 mt-2 bg-white shadow-lg rounded-md w-52 py-2 overflow-hidden transform transition-all duration-300 ${
                      dashboardDropdown
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 pointer-events-none"
                    }`}
                  >
                    {dashboardLinks.map((item) => (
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
              )}
            </>
          )}
        </ul>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center space-x-5">
          {token ? (
            <>
              <span className="font-medium text-blue-900">
                {loadingRole ? "Loading..." : `Hello , ${userName || "User"}`}
              </span>

              <button
                onClick={() => {
                  localStorage.clear();
                  setUserRole("");
                  setUserName("");
                  navigate("/login");
                }}
                className="text-gray-600 hover:text-blue-900 font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-blue-900">
                Login
              </Link>
              <Link to="/register" className="text-gray-600 hover:text-blue-900">
                Register
              </Link>
            </>
          )}

          <Link
            to="/contact"
            className="bg-gradient-to-r from-blue-900 to-blue-400 text-white px-5 py-2 font-semibold shadow-md"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-blue-900 ml-auto"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t shadow-md transition-all overflow-hidden ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col space-y-4 p-5 text-gray-700 font-medium">
          <li>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About Us
            </Link>
          </li>

          <li>
            <details>
              <summary className="cursor-pointer flex justify-between items-center">
                Courses <FontAwesomeIcon icon={faChevronDown} />
              </summary>
              <ul className="pl-4 mt-2 space-y-2">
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

          {token && dashboardLinks.length > 0 && (
            <>
              {dashboardLinks.length > 1 ? (
                <li>
                  <details>
                    <summary className="cursor-pointer flex justify-between items-center">
                      Dashboard <FontAwesomeIcon icon={faChevronDown} />
                    </summary>
                    <ul className="pl-4 mt-2 space-y-2">
                      {dashboardLinks.map((item) => (
                        <li key={item.path}>
                          <Link
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate(dashboardLinks[0].path);
                    }}
                    className="w-full text-left"
                  >
                    {dashboardLinks[0].name}
                  </button>
                </li>
              )}
            </>
          )}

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

          {!token && (
            <>
              <li>
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" onClick={() => setMenuOpen(false)}>
                  Register
                </Link>
              </li>
            </>
          )}

          <li>
            <Link
              to="/contact"
              className="bg-gradient-to-r from-blue-900 to-blue-400 text-white px-5 py-2 rounded-full font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;



// // import React from "react";
// // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// // import { faEnvelope, faGlobe, faLock } from "@fortawesome/free-solid-svg-icons";
// // import { faGithub, faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";

// // const Login = () => {
// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-purple-200 mt-8">
// //       <div className="bg-white shadow-xl rounded-2xl flex overflow-hidden w-[900px] max-w-full">
// //         {/* Left Section - Form */}
// //         <div className="w-1/2 p-10">
// //           <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
// //           <h3 className="text-xl font-semibold text-gray-700 mb-6">Login</h3>

// //           {/* Email */}
// //           <div className="relative mb-4">
// //             <FontAwesomeIcon
// //               icon={faEnvelope}
// //               className="absolute top-4 left-3 text-gray-400"
// //             />
// //             <input
// //               type="email"
// //               placeholder="username@gmail.com"
// //               className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="relative mb-2">
// //             <FontAwesomeIcon
// //               icon={faLock}
// //               className="absolute top-4 left-3 text-gray-400"
// //             />
// //             <input
// //               type="password"
// //               placeholder="Password"
// //               className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
// //             />
// //           </div>

// //           <p className="text-sm text-blue-900 mb-4 cursor-pointer">Forgot Password?</p>

// //           {/* Button */}
// //           <button className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-600 transition mb-6">
// //             Sign In
// //           </button>

// //           {/* Divider */}
// //           <div className="flex items-center mb-6">
// //             <div className="flex-grow border-t border-gray-300"></div>
// //             <span className="mx-2 text-gray-500">or continue with</span>
// //             <div className="flex-grow border-t border-gray-300"></div>
// //           </div>

// //           {/* Social Buttons with Font Awesome */}
// //           <div className="flex justify-center gap-4">
// //             <button className="p-3 border rounded-full hover:bg-gray-100">
// //               <FontAwesomeIcon icon={faGoogle} className="text-red-500" size="lg" />
// //             </button>
// //             <button className="p-3 border rounded-full hover:bg-gray-100">
// //               <FontAwesomeIcon icon={faGithub} size="lg" />
// //             </button>
// //             <button className="p-3 border rounded-full hover:bg-gray-100">
// //               <FontAwesomeIcon icon={faFacebook} className="text-blue-600" size="lg" />
// //             </button>
// //           </div>

// //           <p className="mt-6 text-sm text-gray-600">
// //             Don’t have an account?{" "}
// //             <span className="text-indigo-600 font-semibold cursor-pointer">
// //               Register for free
// //             </span>
// //           </p>
// //         </div>

// //         {/* Right Section - Image */}
// //         <div className="w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
// //           <img
// //             src="src/assets/person2.png"
// //             alt="student"
// //             className="w-[300px] mb-6"
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faUser, faLock } from "@fortawesome/free-solid-svg-icons";
// import { faGithub, faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
// import { Link } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       // Send credentials to Django JWT endpoint
//       const res = await axios.post("http://127.0.0.1:8000/api/token/", {
//       username,
//       password,
// });

//       // Save JWT tokens
//       localStorage.setItem("access", res.data.access);
//       localStorage.setItem("refresh", res.data.refresh);
//       localStorage.setItem("username", username);

//       // Get user role
//       try {
//         const roleRes = await axios.get("http://127.0.0.1:8000/api/user/role/", {
//           headers: {
//             Authorization: `Bearer ${res.data.access}`,
//           },
//         });

//         const userRole = roleRes.data.role;
//         localStorage.setItem("userRole", userRole);
//         localStorage.setItem("userId", roleRes.data.user_id || "");
//         localStorage.setItem("userEmail", roleRes.data.email || username);

//         // Redirect based on role
//         if (userRole === "admin") {
//           navigate("/");
//         } else if (userRole === "staff") {
//           navigate("/");
//         } else {
//           navigate("/");
//         }
//       } catch (roleErr) {
//         console.error("Error getting user role:", roleErr);
//         // Default to student if role fetch fails
//         localStorage.setItem("userRole", "student");
//         navigate("/student/dashboard");
//       }
//     } catch (err) {
//       console.error("Login failed:", err);
//       if (err.response?.status === 401) {
//         setError("Invalid username or password");
//       } else {
//         setError("Something went wrong. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-100 to-purple-200 mt-8">
//       <div className="bg-white shadow-xl rounded-2xl flex overflow-hidden w-[900px] max-w-full">
//         {/* Left Section - Form */}
//         <div className="w-1/2 p-10">
//           <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
//           <h3 className="text-xl font-semibold text-gray-700 mb-6">Login</h3>

//           <form onSubmit={handleLogin}>
//             {/* Username */}
//             <div className="relative mb-4">
//               <FontAwesomeIcon icon={faUser} className="absolute top-4 left-3 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Enter your username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 required
//               />
//             </div>

//             {/* Password */}
//             <div className="relative mb-2">
//               <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 required
//               />
//             </div>

//             {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

//             {/* Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-linear-to-r from-blue-900 to-blue-300 text-white transition mt-3 mb-6 p-3 rounded-2xl"
//             >
//               {loading ? "Signing in..." : "Sign In"}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="flex items-center mb-6">
//             <div className="grow border-t border-gray-300"></div>
//             <span className="mx-2 text-gray-500">or continue with</span>
//             <div className="grow border-t border-gray-300"></div>
//           </div>

//           {/* Social Buttons */}
//           <div className="flex justify-center gap-4">
//             <button className="p-3 border rounded-full hover:bg-gray-100">
//               <FontAwesomeIcon icon={faGoogle} className="text-red-500" size="lg" />
//             </button>
//             <button className="p-3 border rounded-full hover:bg-gray-100">
//               <FontAwesomeIcon icon={faGithub} size="lg" />
//             </button>
//             <button className="p-3 border rounded-full hover:bg-gray-100">
//               <FontAwesomeIcon icon={faFacebook} className="text-blue-600" size="lg" />
//             </button>
//           </div>

//           <p className="mt-6 text-sm text-gray-600">
//             Don’t have an account?{" "}
//             <Link to="/register" className="text-indigo-600 font-semibold cursor-pointer">
//               Register 
//             </Link>
//           </p>
//         </div>

//         {/* Right Section - Image */}
//         <div className="w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
//           <img
//             src="src/assets/person2.png"
//             alt="student"
//             className="w-[300px] mb-6"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // <-- new state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data: tokenData } = await axios.post("http://127.0.0.1:8000/api/token/", {
        username,
        password,
      });

      localStorage.setItem("access", tokenData.access);
      localStorage.setItem("token", tokenData.access);
      localStorage.setItem("refresh", tokenData.refresh);
      localStorage.setItem("username", username);

      const { data: roleData } = await axios.get("http://127.0.0.1:8000/api/user/role/", {
        headers: { Authorization: `Bearer ${tokenData.access}` },
      });

      const normalizedRole =
        roleData.role === "user" ? "student" : roleData.role || "student";

      localStorage.setItem("userRole", normalizedRole);
      localStorage.setItem("userId", roleData.user_id || "");
      localStorage.setItem("userEmail", roleData.email || username);

      if (normalizedRole === "admin") {
        navigate("/admin/dashboard/home");
      } else if (normalizedRole === "staff") {
        navigate("/staff/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Invalid username or password");
      } else {
        setError("Unable to login right now. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-purple-200 mt-8">
      <div className="bg-white shadow-xl rounded-2xl flex overflow-hidden w-[900px] max-w-full">
        <div className="w-1/2 p-10">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
          <h3 className="text-xl font-semibold text-gray-700 mb-6">Login</h3>

          <form onSubmit={handleLogin}>
            {/* Username */}
            <div className="relative mb-4">
              <FontAwesomeIcon icon={faUser} className="absolute top-4 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>

            {/* Password */}
            <div className="relative mb-2">
              <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"} // toggle type
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pl-10 pr-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
              <span
                className="absolute right-3 top-4 text-gray-400 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </span>
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-900 to-blue-300 text-white transition mt-3 mb-6 p-3 rounded-2xl"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Social login & register link */}
          <div className="flex items-center mb-6">
            <div className="grow border-t border-gray-300"></div>
            <span className="mx-2 text-gray-500">or continue with</span>
            <div className="grow border-t border-gray-300"></div>
          </div>
          <div className="flex justify-center gap-4 mb-6">
            <button className="p-3 border rounded-full hover:bg-gray-100">
              <FontAwesomeIcon icon={faGoogle} className="text-red-500" size="lg" />
            </button>
            <button className="p-3 border rounded-full hover:bg-gray-100">
              <FontAwesomeIcon icon={faGithub} size="lg" />
            </button>
            <button className="p-3 border rounded-full hover:bg-gray-100">
              <FontAwesomeIcon icon={faFacebook} className="text-blue-600" size="lg" />
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register" className="text-indigo-600 font-semibold cursor-pointer">
              Register
            </Link>
          </p>
        </div>

        {/* Right Section */}
        <div className="w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
          <img src="src/assets/person2.png" alt="student" className="w-[300px] mb-6" />
        </div>
      </div>
    </div>
  );
};

export default Login;



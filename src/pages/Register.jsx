// // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// // import axios from "axios";
// // import {useNavigate,Link} from "react-router-dom"
// // import { faEnvelope, faLock, faUser } from "@fortawesome/free-solid-svg-icons";
// // import { useState } from "react";

// // const Register = () => {
// //   const [formData, setFormData] = useState({
// //     username: "",
// //     email: "",
// //     password: "",
// //     confirmPassword: "",
// //   });
  
// //   const [message, setMessage] = useState("");
// //   const navigate = useNavigate();

// //   // Handle input changes
// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   // Submit signup data to Django backend
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     try {
// //       const res = await axios.post("http://127.0.0.1:8000/api/register/", formData);
      
// //       // Save tokens if backend returns them
// //       if (res.data.access && res.data.refresh) {
// //         localStorage.setItem("access", res.data.access);
// //         localStorage.setItem("refresh", res.data.refresh);
// //       }

// //       // Optionally save username
// //       if (res.data.username) {
// //         localStorage.setItem("username", res.data.username);
// //       }

// //       navigate("/"); // Redirect to homepage
// //     } catch (err) {
// //       const msg =
// //         err.response?.data?.error ||
// //         err.response?.data?.detail ||
// //         "Signup failed. Please try again.";
// //       setError(msg);
// //       console.error("Signup error:", err);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-100 to-purple-200 mt-8">
// //       <div className="bg-white shadow-xl rounded-2xl flex overflow-hidden w-[900px] max-w-full">
// //         {/* Left Section */}
// //         <div className="w-1/2 p-10">
// //           <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
// //           <h3 className="text-xl font-semibold text-gray-600 mb-6">Create Account</h3>

// //           <form onSubmit={handleSubmit}>
// //             {/* Username */}
// //             <div className="relative mb-4">
// //               <FontAwesomeIcon icon={faUser} className="absolute top-4 left-3 text-gray-400" />
// //               <input
// //                 type="text"
// //                 name="username"
// //                 placeholder="Username"
// //                 value={formData.username}
// //                 onChange={handleChange}
// //                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
// //                 required
// //               />
// //             </div>

// //             {/* Email */}
// //             <div className="relative mb-4">
// //               <FontAwesomeIcon icon={faEnvelope} className="absolute top-4 left-3 text-gray-400" />
// //               <input
// //                 type="email"
// //                 name="email"
// //                 placeholder="Email"
// //                 value={formData.email}
// //                 onChange={handleChange}
// //                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
// //                 required
// //               />
// //             </div>

// //             {/* Password */}
// //             <div className="relative mb-4">
// //               <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
// //               <input
// //                 type="password"
// //                 name="password"
// //                 placeholder="Password"
// //                 value={formData.password}
// //                 onChange={handleChange}
// //                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
// //                 required
// //               />
// //             </div>

// //             {/* Confirm Password */}
// //             <div className="relative mb-4">
// //               <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
// //               <input
// //                 type="password"
// //                 name="confirmPassword"
// //                 placeholder="Confirm Password"
// //                 value={formData.confirmPassword}
// //                 onChange={handleChange}
// //                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
// //                 required
// //               />
// //             </div>

// //             <button
// //               type="submit"
// //               className="w-full bg-linear-to-r from-blue-900  to-blue-300 text-white transition  mt-3 mb-6 p-3 rounded-2xl"

// //             >
// //               Register
// //             </button>

// //             {message && <p className="mt-4 text-sm text-center text-red-600">{message}</p>}
// //           </form>
// //         </div>

// //         {/* Right Section - Image */}
// //         <div className="w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
// //           <img src="src/assets/Register.png" alt="student" className="w-[300px] mb-6" />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Register;
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { faEnvelope, faLock, faUser } from "@fortawesome/free-solid-svg-icons";
// import { useState } from "react";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [accountType, setAccountType] = useState("student"); // student | staff
//   const [staffInfo, setStaffInfo] = useState({
//     name: "",
//     role: "",
//   });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleStaffChange = (e) => {
//     setStaffInfo({ ...staffInfo, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     try {
//       const endpoint =
//         accountType === "staff"
//           ? "http://127.0.0.1:8000/api/register/staff/"
//           : "http://127.0.0.1:8000/api/register/";

//       const payload =
//         accountType === "staff"
//           ? {
//               ...formData,
//               name: staffInfo.name || formData.username,
//               role: staffInfo.role || "Instructor",
//             }
//           : formData;

//       const res = await axios.post(endpoint, payload);

//       // Save tokens to local storage
//       localStorage.setItem("access", res.data.access);
//       localStorage.setItem("refresh", res.data.refresh);
//       localStorage.setItem("username", res.data.username);
//       if (res.data.role) {
//         localStorage.setItem("userRole", res.data.role);
//       }

//       setSuccess(
//         accountType === "staff"
//           ? "Staff account created! Redirecting to login..."
//           : "Registration successful! Redirecting..."
//       );
//       setTimeout(() => navigate("/login"), 1500);
//     } catch (err) {
//       const msg =
//         err.response?.data?.error ||
//         err.response?.data?.detail ||
//         "Signup failed. Please try again.";
//       setError(msg);
//       console.error("Signup error:", err);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-purple-200 mt-8">
//       <div className="bg-white shadow-xl rounded-2xl flex flex-col md:flex-row overflow-hidden w-[900px] max-w-full">
//         {/* Left Section */}
//         <div className="w-full md:w-1/2 p-10">
//           <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
//           <h3 className="text-xl font-semibold text-gray-600 mb-6">Create Account</h3>

//           <form onSubmit={handleSubmit}>
//             {/* Account Type Toggle */}
//             <div className="flex items-center gap-3 mb-4">
//               <button
//                 type="button"
//                 onClick={() => setAccountType("student")}
//                 className={`flex-1 py-2 rounded-lg border ${
//                   accountType === "student"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "border-gray-300 text-gray-600"
//                 }`}
//               >
//                 Student Account
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setAccountType("staff")}
//                 className={`flex-1 py-2 rounded-lg border ${
//                   accountType === "staff"
//                     ? "bg-purple-600 text-white border-purple-600"
//                     : "border-gray-300 text-gray-600"
//                 }`}
//               >
//                 Staff Account
//               </button>
//             </div>

//             {/* Username */}
//             <div className="relative mb-4">
//               <FontAwesomeIcon icon={faUser} className="absolute top-4 left-3 text-gray-400" />
//               <input
//                 type="text"
//                 name="username"
//                 placeholder="Username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 required
//               />
//             </div>

//             {/* Email */}
//             <div className="relative mb-4">
//               <FontAwesomeIcon icon={faEnvelope} className="absolute top-4 left-3 text-gray-400" />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 required
//               />
//             </div>

//             {/* Staff Fields */}
//             {accountType === "staff" && (
//               <>
//                 <div className="mb-4">
//                   <label className="block text-sm text-gray-600 mb-1">Full Name</label>
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Full Name"
//                     value={staffInfo.name}
//                     onChange={handleStaffChange}
//                     className="w-full p-3 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                     required
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label className="block text-sm text-gray-600 mb-1">Staff Role / Department</label>
//                   <input
//                     type="text"
//                     name="role"
//                     placeholder="e.g. Instructor, Mentor"
//                     value={staffInfo.role}
//                     onChange={handleStaffChange}
//                     className="w-full p-3 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                   />
//                 </div>
//               </>
//             )}

//             {/* Password */}
//             <div className="relative mb-4">
//               <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 required
//               />
//             </div>

//             {/* Confirm Password */}
//             <div className="relative mb-4">
//               <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 required
//               />
//             </div>

//             {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
//             {success && <p className="text-green-600 text-sm mb-3">{success}</p>}

//             <button
//               type="submit"
//               className="w-full bg-gradient-to-r from-blue-900 to-blue-300 text-white transition mt-3 mb-6 p-3 rounded-2xl"
//             >
//               Register
//             </button>
//           </form>
//         </div>

//         {/* Right Section - Image */}
//         <div className="w-full md:w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
//           <img src="src/assets/Register.png" alt="student" className="w-[300px] mb-6" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { faEnvelope, faLock, faUser, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false); // <-- new
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // <-- new

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [accountType, setAccountType] = useState("student"); // student | staff
  const [staffInfo, setStaffInfo] = useState({
    name: "",
    role: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStaffChange = (e) => {
    setStaffInfo({ ...staffInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const endpoint =
        accountType === "staff"
          ? "http://127.0.0.1:8000/api/register/staff/"
          : "http://127.0.0.1:8000/api/register/";

      const payload =
        accountType === "staff"
          ? {
              ...formData,
              name: staffInfo.name || formData.username,
              role: staffInfo.role || "Instructor",
            }
          : formData;

      const res = await axios.post(endpoint, payload);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("username", res.data.username);
      if (res.data.role) localStorage.setItem("userRole", res.data.role);

      setSuccess(
        accountType === "staff"
          ? "Staff account created! Redirecting to login..."
          : "Registration successful! Redirecting..."
      );
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.detail ||
        "Signup failed. Please try again.";
      setError(msg);
      console.error("Signup error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-purple-200 mt-8">
      <div className="bg-white shadow-xl rounded-2xl flex flex-col md:flex-row overflow-hidden w-[900px] max-w-full">
        {/* Left Section */}
        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
          <h3 className="text-xl font-semibold text-gray-600 mb-6">Create Account</h3>

          <form onSubmit={handleSubmit}>
            {/* Account Type Toggle */}
            <div className="flex items-center gap-3 mb-4">
              <button
                type="button"
                onClick={() => setAccountType("student")}
                className={`flex-1 py-2 rounded-lg border ${
                  accountType === "student"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-gray-300 text-gray-600"
                }`}
              >
                Student Account
              </button>
              <button
                type="button"
                onClick={() => setAccountType("staff")}
                className={`flex-1 py-2 rounded-lg border ${
                  accountType === "staff"
                    ? "bg-purple-600 text-white border-purple-600"
                    : "border-gray-300 text-gray-600"
                }`}
              >
                Staff Account
              </button>
            </div>

            {/* Username */}
            <div className="relative mb-4">
              <FontAwesomeIcon icon={faUser} className="absolute top-4 left-3 text-gray-400" />
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>

            {/* Email */}
            <div className="relative mb-4">
              <FontAwesomeIcon icon={faEnvelope} className="absolute top-4 left-3 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 pl-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>

            {/* Staff Fields */}
            {accountType === "staff" && (
              <>
                <div className="mb-4">
                  <label className="block text-sm text-gray-600 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={staffInfo.name}
                    onChange={handleStaffChange}
                    className="w-full p-3 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm text-gray-600 mb-1">Staff Role / Department</label>
                  <input
                    type="text"
                    name="role"
                    placeholder="e.g. Instructor, Mentor"
                    value={staffInfo.role}
                    onChange={handleStaffChange}
                    className="w-full p-3 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
              </>
            )}

            {/* Password */}
            <div className="relative mb-4">
              <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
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

            {/* Confirm Password */}
            <div className="relative mb-4">
              <FontAwesomeIcon icon={faLock} className="absolute top-4 left-3 text-gray-400" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full p-3 pl-10 pr-10 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
              <span
                className="absolute right-3 top-4 text-gray-400 cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
              </span>
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
            {success && <p className="text-green-600 text-sm mb-3">{success}</p>}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-900 to-blue-300 text-white transition mt-3 mb-6 p-3 rounded-2xl"
            >
              Register
            </button>
          </form>
        </div>

        {/* Right Section - Image */}
        <div className="w-full md:w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
          <img src="src/assets/Register.png" alt="student" className="w-[300px] mb-6" />
        </div>
      </div>
    </div>
  );
};

export default Register;


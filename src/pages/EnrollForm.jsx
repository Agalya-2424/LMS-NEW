import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api";

const EnrollForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [courseList, setCourseList] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoadingCourses(true);
        const { data } = await API.get("courses/");
        setCourseList(Array.isArray(data) ? data : []);
      } catch (err) {
        console.log("Error loading courses:", err);
        setCourseList([]);
        setError("Unable to load courses right now. Please try again.");
      } finally {
        setLoadingCourses(false);
      }
    };

    fetchCourses();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.course) {
      setError("Please select a course");
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      course: parseInt(formData.course, 10),
    };

    try {
      setSubmitting(true);
      const { data } = await API.post("enroll/", payload);

      // Find the selected course details
      const selectedCourse = courseList.find(
        (c) => String(c.id) === String(formData.course)
      );

      if (!selectedCourse) {
        setError("Selected course not found. Please refresh and try again.");
        return;
      }

      const toStore = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        id: selectedCourse.id,
        title: selectedCourse.title,
        duration: selectedCourse.duration,
        price: selectedCourse.price,
        description: selectedCourse.description,
      };

      localStorage.setItem("enrollmentData", JSON.stringify(toStore));

      setSuccess(data.message || "Enrollment Successful!");

      setTimeout(() => {
        navigate("/payment");
      }, 1000);
    } catch (error) {
      console.error("Error:", error);
      setError(error.response?.data?.error || "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="  mt-10 min-h-screen flex items-center justify-center bg-blue-100 text-gray-800 p-8">
      <div className="flex flex-col md:flex-row items-center justify-between w-full  max-w-4xl  bg-white/10 rounded-3xl overflow-hidden shadow-2xl border border-white/20 backdrop-blur-lg">
        {/* LEFT SIDE - Text and Image */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 p-10 text-center md:text-left space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Upgrade Your Skills,
            <br />
            <span className="text-blue-900">Enroll Today!</span>
          </h1>
          <p className="text-gray/80 text-lg">
            Join top-rated courses designed by industry experts. Build your
            career with confidence and grow your knowledge every day.
          </p>

          <motion.img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
            alt="Enroll illustration"
            className="mx-auto md:mx-0 w-64 md:w-80 drop-shadow-lg"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* RIGHT SIDE - Form */}
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 bg-white text-gray-900 rounded-t-3xl md:rounded-none md:rounded-r-3xl p-8 md:p-10"
        >
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
            Enroll in Course
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
                placeholder="+91 "
              />
            </div>

            {/* Course */}
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Select Course
              </label>

              {loadingCourses ? (
                <div className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 animate-pulse">
                  Loading courses...
                </div>
              ) : (
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
                >
                  <option value="">-- Choose a course --</option>

                  {courseList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Message (Optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
                placeholder="Any special requirements?"
              />
            </div>

            {/* Submit Button */}
            {error && (
              <div className="w-full text-center text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg py-2">
                {error}
              </div>
            )}
            {success && (
              <div className="w-full text-center text-green-600 text-sm bg-green-50 border border-green-200 rounded-lg py-2">
                {success}
              </div>
            )}

            <motion.button
              whileHover={{ scale: submitting ? 1 : 1.05 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
              type="submit"
              disabled={submitting || loadingCourses}
              className="w-full py-2 rounded-lg bg-blue-900 text-white font-semibold shadow-lg hover:bg-blue-800 transition disabled:opacity-60"
            >
              {submitting ? "Processing..." : "Enroll Now"}
            </motion.button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-700 text-sm mt-6">
            Already registered?{" "}
            <span
              className="text-blue-900 font-medium cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Sign in
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default EnrollForm;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// const EnrollForm = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     course: "",
//     message: "",
//   });

//   const [courseList, setCourseList] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Fetch courses
//   useEffect(() => {
//     const fetchCourses = async () => {
//       try {
//         const token = localStorage.getItem("accessToken");

//         const res = await fetch("http://127.0.0.1:8000/api/courses/", {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: token ? `Bearer ${token}` : "",
//           },
//         });

//         const data = await res.json();

//         if (!res.ok) {
//           console.log("Fetch failed:", data);
//           setCourseList([]);
//         } else if (Array.isArray(data)) {
//           setCourseList(data);
//         } else {
//           setCourseList([]);
//         }
//       } catch (err) {
//         console.log("Error loading courses:", err);
//         setCourseList([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCourses();
//   }, []);

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       name: formData.name,
//       email: formData.email,
//       course: formData.course,
//     };

//     try {
//       const res = await fetch("http://127.0.0.1:8000/api/enroll/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         alert(data.error || "Something went wrong");
//         return;
//       }

//       const selectedCourse = courseList.find(
//         (c) => String(c.id) === String(formData.course)
//       );

//       if (!selectedCourse) {
//         alert("Selected course not found.");
//         return;
//       }

//       const toStore = {
//         name: formData.name,
//         email: formData.email,
//         phone: formData.phone,
//         id: selectedCourse.id,
//         slug: selectedCourse.slug,
//         title: selectedCourse.title,
//         duration: selectedCourse.duration,
//         price: selectedCourse.price,
//         extra: selectedCourse.extra,
//       };

//       localStorage.setItem("enrollmentData", JSON.stringify(toStore));

//       const toast = document.createElement("div");
//       toast.innerText = "✅ Enrollment Successful!";
//       toast.className =
//         "fixed top-5 right-5 bg-blue-900 text-white px-5 py-3 rounded-xl shadow-lg z-50 animate-bounce";
//       document.body.appendChild(toast);

//       setTimeout(() => {
//         toast.remove();
//         navigate("/payment");
//       }, 1200);
//     } catch (error) {
//       console.error("Error:", error);
//       alert("Network error");
//     }
//   };

//   return (
//     <div className="mt-10 min-h-screen flex items-center justify-center bg-blue-100 text-gray-800 p-8">
//       <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl bg-white/10 rounded-3xl overflow-hidden shadow-2xl border border-white/20 backdrop-blur-lg">
        
//         {/* LEFT SIDE */}
//         <motion.div
//           initial={{ x: -30, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="w-full md:w-1/2 p-10 text-center md:text-left space-y-6"
//         >
//           <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
//             Upgrade Your Skills,
//             <br />
//             <span className="text-blue-900">Enroll Today!</span>
//           </h1>

//           <p className="text-gray/80 text-lg">
//             Join top-rated courses designed by industry experts. Build your
//             career with confidence.
//           </p>

//           <motion.img
//             src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
//             alt="Enroll illustration"
//             className="mx-auto md:mx-0 w-64 md:w-80 drop-shadow-lg"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           />
//         </motion.div>

//         {/* RIGHT SIDE */}
//         <motion.div
//           initial={{ x: 30, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="w-full md:w-1/2 bg-white text-gray-900 rounded-t-3xl md:rounded-none md:rounded-r-3xl p-8 md:p-10"
//         >
//           <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
//             Enroll in Course
//           </h2>

//           {loading ? (
//             <p className="text-center text-gray-700">Loading courses...</p>
//           ) : (
//             <form onSubmit={handleSubmit} className="space-y-5">
              
//               {/* Full Name */}
//               <div>
//                 <label className="block text-gray-700 text-sm mb-1">Full Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   placeholder="Enter your full name"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-gray-700 text-sm mb-1">Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   placeholder="Enter your email"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
//                 />
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="block text-gray-700 text-sm mb-1">Phone Number</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   required
//                   placeholder="+91"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
//                 />
//               </div>

//               {/* Course Dropdown */}
//               <div>
//                 <label className="block text-gray-700 text-sm mb-1">Select Course</label>

//                 <select
//                   name="course"
//                   value={formData.course}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
//                 >
//                   <option value="">-- Choose a course --</option>

//                   {Array.isArray(courseList) &&
//                     courseList.map((c) => (
//                       <option key={c.id} value={c.id}>
//                         {c.title}
//                       </option>
//                     ))}
//                 </select>
//               </div>

//               {/* Message */}
//               <div>
//                 <label className="block text-gray-700 text-sm mb-1">
//                   Message (Optional)
//                 </label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   rows="3"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 outline-none"
//                   placeholder="Any special requirements?"
//                 />
//               </div>

//               {/* Submit */}
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.98 }}
//                 type="submit"
//                 className="w-full py-2 rounded-lg bg-blue-900 text-white font-semibold shadow-lg hover:bg-blue-800 transition"
//               >
//                 Enroll Now
//               </motion.button>

//             </form>
//           )}

//           <p className="text-center text-gray-700 text-sm mt-6">
//             Already registered?{" "}
//             <span
//               className="text-blue-900 font-medium cursor-pointer hover:underline"
//               onClick={() => navigate("/login")}
//             >
//               Sign in
//             </span>
//           </p>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default EnrollForm;

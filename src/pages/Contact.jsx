
// // import React from "react";
// // import contactImg from "../assets/girl3.jpg"; // your background image
// // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// // import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
// // import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

// // const Contact = () => {
// //   return (
// //   <div className="h-auto py-10 flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-6 mt-10">


// //       <div className="bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl">

// //         {/* LEFT SIDE - FULL IMAGE */}
// //         <div className="w-full md:w-1/2 relative">
// //           <img
// //             src={contactImg}
// //             alt="girl3"
// //             className="w-140 h-140 object-cover"
// //           />
// //           <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
// //           <div className="absolute bottom-10 left-0 right-0 text-center text-white px-8">
// //             <h2 className="text-3xl font-semibold mb-2">Manage your files the best way</h2>
// //             <p className="text-blue-100 text-sm">
// //               Awesome! We’ve created the perfect place for you to stay connected
// //               and share your ideas with us.
// //             </p>
// //           </div>
// //         </div>

// //         {/* RIGHT SIDE - FORM + CONTACT INFO */}
// //         <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
// //           <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
// //             Contact Us
// //           </h2>

// //           <form className="flex flex-col gap-4">
// //             <input
// //               type="text"
// //               placeholder="Full Name"
// //               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
// //             />
// //             <input
// //               type="email"
// //               placeholder="Email"
// //               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
// //             />
// //             <textarea
// //               placeholder="Message"
// //               rows="4"
// //               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
// //             ></textarea>

// //             <button
// //               type="submit"
// //               className="bg-gradient-to-r from-blue-900 to-blue-400 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 hover:scale-105"
// //             >
// //               Submit
// //             </button>
// //           </form>

// //           {/* EMAIL + SOCIAL ICONS CENTERED */}
// //           <div className="mt-8 flex flex-col items-center gap-4">
// //             <div className="flex items-center gap-2 text-gray-700">
// //               <FontAwesomeIcon icon={faEnvelope} />
// //               <a
// //                 href="mailto:skillupacademy@gmail.com"
// //                 className="underline"
// //               >
// //                 skillupacademy@gmail.com
// //               </a>
// //             </div>

// //             <div className="flex gap-5 text-2xl text-blue-900">
// //               <FontAwesomeIcon
// //                 icon={faInstagram}
// //                 className="cursor-pointer hover:text-pink-600 transition-all duration-300"
// //               />
// //               <FontAwesomeIcon
// //                 icon={faFacebook}
// //                 className="cursor-pointer hover:text-blue-700 transition-all duration-300"
// //               />
// //               <FontAwesomeIcon
// //                 icon={faLinkedin}
// //                 className="cursor-pointer hover:text-blue-800 transition-all duration-300"
// //               />
// //             </div>
// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default Contact;
// // import React from "react";
// // import contactImg from "../assets/girl3.jpg";
// // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// // import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
// // import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

// // const Contact = () => {
// //   return (
// //     <div className="h-auto py-10 flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-6 mt-10">
// //       <div className="bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl">
// //         {/* LEFT SIDE - FULL IMAGE */}
// //         <div className="w-full md:w-1/2 relative">
// //           <img src={contactImg} alt="girl3" className="w-140 h-140 object-cover" />
// //           <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
// //           <div className="absolute bottom-10 left-0 right-0 text-center text-white px-8">
// //             <h2 className="text-3xl font-semibold mb-2">Manage your files the best way</h2>
// //             <p className="text-blue-100 text-sm">
// //               Awesome! We’ve created the perfect place for you to stay connected and share your ideas with us.
// //             </p>
// //           </div>
// //         </div>

// //         {/* RIGHT SIDE - FORM + CONTACT INFO */}
// //         <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
// //           <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">Contact Us</h2>

// //           {/* ✅ Updated Form */}
// //           <form
// //             className="flex flex-col gap-4"
// //             onSubmit={async (e) => {
// //               e.preventDefault();
// //               const formData = {
// //                 name: e.target[0].value,
// //                 email: e.target[1].value,
// //                 message: e.target[2].value,
// //               };

// //               try {
// //                 const response = await fetch("http://127.0.0.1:8000/api/contact/submit/", {
// //                   method: "POST",
// //                   headers: {
// //                     "Content-Type": "application/json",
// //                   },
// //                   body: JSON.stringify(formData),
// //                 });

// //                 if (response.ok) {
// //                   alert("Message sent successfully!");
// //                 } else {
// //                   alert("Failed to send message.");
// //                 }
// //               } catch (error) {
// //                 console.error(error);
// //                 alert("Error occurred while sending message.");
// //               }
// //             }}
// //           >
// //             <input
// //               type="text"
// //               placeholder="Full Name"
// //               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
// //             />
// //             <input
// //               type="email"
// //               placeholder="Email"
// //               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
// //             />
// //             <textarea
// //               placeholder="Message"
// //               rows="4"
// //               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
// //             ></textarea>

// //             <button
// //               type="submit"
// //               className="bg-gradient-to-r from-blue-900 to-blue-400 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 hover:scale-105"
// //             >
// //               Submit
// //             </button>
// //           </form>

// //           {/* EMAIL + SOCIAL ICONS CENTERED */}
// //           <div className="mt-8 flex flex-col items-center gap-4">
// //             <div className="flex items-center gap-2 text-gray-700">
// //               <FontAwesomeIcon icon={faEnvelope} />
// //               <a href="mailto:skillupacademy@gmail.com" className="underline">
// //                 skillupacademy@gmail.com
// //               </a>
// //             </div>

// //             <div className="flex gap-5 text-2xl text-blue-900">
// //               <FontAwesomeIcon
// //                 icon={faInstagram}
// //                 className="cursor-pointer hover:text-pink-600 transition-all duration-300"
// //               />
// //               <FontAwesomeIcon
// //                 icon={faFacebook}
// //                 className="cursor-pointer hover:text-blue-700 transition-all duration-300"
// //               />
// //               <FontAwesomeIcon
// //                 icon={faLinkedin}
// //                 className="cursor-pointer hover:text-blue-800 transition-all duration-300"
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Contact;
// import React from "react";
// import API from "../api"; // ✅ import axios instance
// import contactImg from "../assets/girl3.jpg";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
// import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";


// const Contact = () => {
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = {
//       name: e.target[0].value,
//       email: e.target[1].value,
//       message: e.target[2].value,
//     };

//     try {
//       const response = await API.post("contact/submit/", formData); // ✅ uses baseURL
//       if (response.status === 201) {
//         alert("Submitted Successfully!");
//         e.target.reset(); // clear the form
//       }
//     } catch (error) {
//       console.error("Error:", error.response?.data || error.message);
//       alert("Failed to send message. Check console for details.");
//     }
//   };

//   return (
//     <div className="h-auto py-10 flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-6 mt-10">
//       <div className="bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl">
//         {/* LEFT SIDE */}
//         <div className="w-full md:w-1/2 relative">
//           <img src={contactImg} alt="girl3" className="w-140 h-140 object-cover" />
//           <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
//           <div className="absolute bottom-10 left-0 right-0 text-center text-white px-8">
//             <h2 className="text-3xl font-semibold mb-2">Manage your files the best way</h2>
//             <p className="text-blue-100 text-sm">
//               Awesome! We’ve created the perfect place for you to stay connected and share your ideas with us.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
//           <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">Contact Us</h2>

//           <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
//             <input
//               type="text"
//               placeholder="Full Name"
//               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//             />
//             <textarea
//               placeholder="Message"
//               rows="4"
//               className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//             ></textarea>

//             <button
//               type="submit"
//               className="bg-gradient-to-r from-blue-900 to-blue-400 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 hover:scale-105"
//             >
//               Submit
//             </button>
//           </form>

//           {/* CONTACT INFO */}
//           <div className="mt-8 flex flex-col items-center gap-4">
//             <div className="flex items-center gap-2 text-gray-700">
//               <FontAwesomeIcon icon={faEnvelope} />
//               <a href="mailto:skillupacademy@gmail.com" className="underline">
//                 skillupacademy@gmail.com
//               </a>
//             </div>

//             <div className="flex gap-5 text-2xl text-blue-900">
//               <FontAwesomeIcon icon={faInstagram} className="cursor-pointer hover:text-pink-600 transition-all duration-300" />
//               <FontAwesomeIcon icon={faFacebook} className="cursor-pointer hover:text-blue-700 transition-all duration-300" />
//               <FontAwesomeIcon icon={faLinkedin} className="cursor-pointer hover:text-blue-800 transition-all duration-300" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;
import React from "react";
import API from "../api";
import contactImg from "../assets/girl3.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

// ⭐ Toastify Imports
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target[0].value,
      email: e.target[1].value,
      message: e.target[2].value,
    };

    try {
      const response = await API.post("contact/submit/", formData);

      if (response.status === 201) {
        toast.success("Message sent successfully! 🎉", {
          position: "top-right",
          autoClose: 2500,
        });

        e.target.reset();
      }
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);

      toast.error("Failed to send message. Try again!", {
        position: "top-right",
        autoClose: 2500,
      });
    }
  };

  return (
    <div className="h-auto py-10 flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-6 mt-10">
      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl">

        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 relative">
          <img src={contactImg} alt="girl3" className="w-140 h-140 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>

          <div className="absolute bottom-10 left-0 right-0 text-center text-white px-8">
            <h2 className="text-3xl font-semibold mb-2">Manage your files the best way</h2>
            <p className="text-blue-100 text-sm">
              Awesome! We’ve created the perfect place for you to stay connected and share your ideas with us.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">Contact Us</h2>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <textarea
              placeholder="Message"
              rows="4"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-900 to-blue-400 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 hover:scale-105"
            >
              Submit
            </button>
          </form>

          {/* CONTACT INFO */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <FontAwesomeIcon icon={faEnvelope} />
              <a href="mailto:skillupacademy@gmail.com" className="underline">
                skillupacademy@gmail.com
              </a>
            </div>

            <div className="flex gap-5 text-2xl text-blue-900">
              <FontAwesomeIcon icon={faInstagram} className="cursor-pointer hover:text-pink-600 transition-all duration-300" />
              <FontAwesomeIcon icon={faFacebook} className="cursor-pointer hover:text-blue-700 transition-all duration-300" />
              <FontAwesomeIcon icon={faLinkedin} className="cursor-pointer hover:text-blue-800 transition-all duration-300" />
            </div>
          </div>
        </div>
      </div>

      {/* ⭐ Toast Container (Required for showing popups) */}
      <ToastContainer />
    </div>
  );
};

export default Contact;




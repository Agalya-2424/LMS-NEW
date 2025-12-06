// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { coursesData } from "../components/coursesData";

// const PaymentPage = () => {
//   const [enrollData, setEnrollData] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [upiId, setUpiId] = useState("");
//   const [isPaying, setIsPaying] = useState(false);
//   const [paymentDone, setPaymentDone] = useState(false);
//   const navigate = useNavigate();
//   // Prevent crash when enrollData is not loaded yet


//   // const findCourse = (key) => {
//   //   for (let category in coursesData) {
//   //     const found = coursesData[category].find((c) =>
//   //       c.title.toLowerCase().replace(/\s+/g, "-").includes(key)
//   //     );
//   //     if (found) return found;
//   //   }
//   //   return null;
//   // };
//   const findCourse = (key) => {
//   for (let category in coursesData) {
//     const found = coursesData[category].find((c) => c.slug === key);
//     if (found) return found;
//   }
//   return null;
// };


//   // useEffect(() => {
//   //   const stored = localStorage.getItem("enrollmentData");
//   //   if (stored) {
//   //     const formData = JSON.parse(stored);
//   //     const courseInfo = findCourse(formData.course);
//   //     if (courseInfo) setEnrollData({ ...formData, ...courseInfo });
//   //   }
//   // }, []);

//   // if (!enrollData) {
//   //   return (
//   //     <div className="min-h-screen flex items-center justify-center bg-blue-50 text-gray-700 text-lg">
//   //       <p>No enrollment details found 😕</p>
//   //     </div>
//   //   );
//   // }
//   useEffect(() => {
//     const stored = localStorage.getItem("enrollmentData");
//     if (stored) {
//       setEnrollData(JSON.parse(stored));
//     }
//   }, []);

//     // Prefer slug if available, otherwise try to map id -> slug via coursesData
//     let keyToLookup = formData.courseSlug || null;

//     if (!keyToLookup && formData.courseId) {
//       // try to find slug from coursesData using id
//       for (let category in coursesData) {
//         const foundById = coursesData[category].find(
//           (c) => String(c.id) === String(formData.courseId)
//         );
//         if (foundById) {
//           keyToLookup = foundById.slug;
//           break;
//         }
//       }
//     }

//     if (keyToLookup) {
//       const courseInfo = findCourse(keyToLookup);
//       if (courseInfo) {
//         setEnrollData({ ...formData, ...courseInfo });
//         return;
//       }
//     }

//     // If nothing matched, still set basic info so user sees name/email/phone
//     setEnrollData({ ...formData });
//   }
// }, []);
// if (!enrollData) {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-blue-50 text-gray-700 text-lg">
//       <p>No enrollment details found 😕</p>
//     </div>
//   );
// }


//   const openPaymentModal = () => setShowModal(true);

//   const handlePayNow = () => {
//     if (!upiId.trim()) return alert("Please enter your UPI ID 💳");

//     setIsPaying(true);
//     setTimeout(() => {
//       setIsPaying(false);
//       setPaymentDone(true);

//       setTimeout(() => {
//         localStorage.removeItem("enrollmentData");
//         navigate("/");
//       }, 2000);
//     }, 2500);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center p-6">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg mt-13"
//       >
//         <h1 className="text-3xl font-bold text-blue-900 text-center mb-6">
//           Payment Summary
//         </h1>

//         <div className="space-y-4 text-gray-800">
//           <div className="flex justify-between border-b pb-2">
//             <span className="font-medium">Full Name:</span>
//             <span>{enrollData.name}</span>
//           </div>
//           <div className="flex justify-between border-b pb-2">
//             <span className="font-medium">Email:</span>
//             <span>{enrollData.email}</span>
//           </div>
//           <div className="flex justify-between border-b pb-2">
//             <span className="font-medium">Phone:</span>
//             <span>{enrollData.phone}</span>
//           </div>
//           <div className="flex justify-between border-b pb-2">
//             <span className="font-medium">Course:</span>
//             <span>{enrollData.title}</span>
//           </div>
//           <div className="flex justify-between border-b pb-2">
//             <span className="font-medium">Duration:</span>
//             <span>{enrollData.duration}</span>
//           </div>
//           <div className="flex justify-between border-b pb-2">
//             <span className="font-medium">Includes:</span>
//             <span>{enrollData.extra}</span>
//           </div>
//           <div className="flex justify-between text-lg font-semibold">
//             <span>Total Amount:</span>
//             <span className="text-blue-900">{enrollData.price}</span>
//           </div>
//         </div>

//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.98 }}
//           onClick={openPaymentModal}
//           className="mt-8 w-full bg-blue-900 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
//         >
//           Pay {enrollData.price}
//         </motion.button>

//         <p
//           onClick={() => navigate("/enroll")}
//           className="text-center text-sm text-blue-900 mt-4 cursor-pointer hover:underline"
//         >
//           ← Go back to Enroll Page
//         </p>
//       </motion.div>

//       {/* Payment Modal */}
//       <AnimatePresence>
//         {showModal && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
//           >
//             <motion.div
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//               transition={{ type: "spring", stiffness: 120 }}
//               className="bg-white rounded-3xl shadow-2xl p-8 w-96 text-center"
//             >
//               {!paymentDone ? (
//                 <>
//                   <h2 className="text-2xl font-bold text-blue-900 mb-3">
//                     Google Pay
//                   </h2>
//                   <p className="text-gray-600 mb-4">
//                     Enter your UPI ID to complete payment
//                   </p>
//                   <input
//                     type="text"
//                     placeholder="example@oksbi"
//                     value={upiId}
//                     onChange={(e) => setUpiId(e.target.value)}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 mb-4"
//                   />

//                   <motion.button
//                     whileTap={{ scale: 0.95 }}
//                     disabled={isPaying}
//                     onClick={handlePayNow}
//                     className={`w-full py-3 rounded-xl font-semibold text-white ${
//                       isPaying
//                         ? "bg-gray-400"
//                         : "bg-blue-900 hover:bg-blue-800 transition"
//                     }`}
//                   >
//                     {isPaying ? "Processing..." : `Pay ${enrollData.price}`}
//                   </motion.button>

//                   <p
//                     onClick={() => setShowModal(false)}
//                     className="mt-3 text-sm text-gray-600 hover:text-red-500 cursor-pointer"
//                   >
//                     Cancel Payment
//                   </p>
//                 </>
//               ) : (
//                 <motion.div
//                   initial={{ scale: 0.8, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   className="flex flex-col items-center"
//                 >
//                   <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
//                     <span className="text-green-600 text-3xl">✔</span>
//                   </div>
//                   <h3 className="text-green-700 font-semibold text-lg">
//                     Payment Successful!
//                   </h3>
//                   <p className="text-gray-600 mt-1">
//                     Redirecting to Home Page...
//                   </p>
//                 </motion.div>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default PaymentPage;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { coursesData } from "../components/coursesData";

const PaymentPage = () => {
  const [enrollData, setEnrollData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const navigate = useNavigate();

  // Find course using slug
  const findCourse = (slug) => {
    for (let category in coursesData) {
      const found = coursesData[category].find((c) => c.slug === slug);
      if (found) return found;
    }
    return null;
  };

  // Load enrollment data from localStorage and merge course details
  useEffect(() => {
    const stored = localStorage.getItem("enrollmentData");
    if (!stored) return;

    const formData = JSON.parse(stored);
    let slugToFind = formData.courseSlug || null;

    // If slug missing, try mapping via courseId
    if (!slugToFind && formData.courseId) {
      for (let category in coursesData) {
        const match = coursesData[category].find(
          (c) => String(c.id) === String(formData.courseId)
        );
        if (match) {
          slugToFind = match.slug;
          break;
        }
      }
    }

    // Merge course details
    if (slugToFind) {
      const courseInfo = findCourse(slugToFind);
      if (courseInfo) {
        setEnrollData({ ...formData, ...courseInfo });
        return;
      }
    }

    // If course not found, still show user's formData
    setEnrollData(formData);
  }, []);

  // If no data found
  if (!enrollData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50 text-gray-700 text-lg">
        <p>No enrollment details found 😕</p>
      </div>
    );
  }

  const openPaymentModal = () => setShowModal(true);

  const handlePayNow = () => {
    if (!upiId.trim()) return alert("Please enter your UPI ID 💳");

    setIsPaying(true);

    setTimeout(() => {
      setIsPaying(false);
      setPaymentDone(true);

      setTimeout(() => {
        localStorage.removeItem("enrollmentData");
        navigate("/");
      }, 2000);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg mt-13"
      >
        <h1 className="text-3xl font-bold text-blue-900 text-center mb-6">
          Payment Summary
        </h1>

        <div className="space-y-4 text-gray-800">
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium">Full Name:</span>
            <span>{enrollData.name}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium">Email:</span>
            <span>{enrollData.email}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium">Phone:</span>
            <span>{enrollData.phone}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium">Course:</span>
            <span>{enrollData.title}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium">Duration:</span>
            <span>{enrollData.duration}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium">Includes:</span>
            <span>{enrollData.extra}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <span>Total Amount:</span>
            <span className="text-blue-900">{enrollData.price}</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={openPaymentModal}
          className="mt-8 w-full bg-blue-900 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
        >
          Pay {enrollData.price}
        </motion.button>

        <p
          onClick={() => navigate("/enroll")}
          className="text-center text-sm text-blue-900 mt-4 cursor-pointer hover:underline"
        >
          ← Go back to Enroll Page
        </p>
      </motion.div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-white rounded-3xl shadow-2xl p-8 w-96 text-center"
            >
              {!paymentDone ? (
                <>
                  <h2 className="text-2xl font-bold text-blue-900 mb-3">
                    Google Pay
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Enter your UPI ID to complete payment
                  </p>
                  <input
                    type="text"
                    placeholder="example@oksbi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 mb-4"
                  />

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    disabled={isPaying}
                    onClick={handlePayNow}
                    className={`w-full py-3 rounded-xl font-semibold text-white ${
                      isPaying
                        ? "bg-gray-400"
                        : "bg-blue-900 hover:bg-blue-800 transition"
                    }`}
                  >
                    {isPaying ? "Processing..." : `Pay ${enrollData.price}`}
                  </motion.button>

                  <p
                    onClick={() => setShowModal(false)}
                    className="mt-3 text-sm text-gray-600 hover:text-red-500 cursor-pointer"
                  >
                    Cancel Payment
                  </p>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <span className="text-green-600 text-3xl">✔</span>
                  </div>
                  <h3 className="text-green-700 font-semibold text-lg">
                    Payment Successful!
                  </h3>
                  <p className="text-gray-600 mt-1">
                    Redirecting to Home Page...
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentPage;


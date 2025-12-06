import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SuccessPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-xl text-red-500">No payment details found!</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-900 text-white px-4 py-2 rounded-lg"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-blue-200 p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-3xl shadow-2xl text-center w-full max-w-md"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
          alt="Success"
          className="w-24 mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          Payment Successful! 🎉
        </h1>
        <p className="text-gray-700 mb-6">
          You have successfully enrolled in <b>{state.course.name}</b>.
        </p>

        <div className="bg-blue-50 p-4 rounded-xl mb-6 text-left">
          <p><b>Name:</b> {state.name}</p>
          <p><b>Email:</b> {state.email}</p>
          <p><b>Course:</b> {state.course.name}</p>
          <p><b>Amount Paid:</b> ₹{state.total}</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/")}
          className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-800"
        >
          Back to Home
        </motion.button>
      </motion.div>
    </div>
  );
};

export default SuccessPage;

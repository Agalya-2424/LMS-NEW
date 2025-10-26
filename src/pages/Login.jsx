import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faGlobe, faLock } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-purple-200 mt-8">
      <div className="bg-white shadow-xl rounded-2xl flex overflow-hidden w-[900px] max-w-full">
        {/* Left Section - Form */}
        <div className="w-1/2 p-10">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">Skillup</h2>
          <h3 className="text-xl font-semibold text-gray-700 mb-6">Login</h3>

          {/* Email */}
          <div className="relative mb-4">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="absolute top-4 left-3 text-gray-400"
            />
            <input
              type="email"
              placeholder="username@gmail.com"
              className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Password */}
          <div className="relative mb-2">
            <FontAwesomeIcon
              icon={faLock}
              className="absolute top-4 left-3 text-gray-400"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <p className="text-sm text-blue-900 mb-4 cursor-pointer">Forgot Password?</p>

          {/* Button */}
          <button className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-600 transition mb-6">
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center mb-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-2 text-gray-500">or continue with</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Social Buttons with Font Awesome */}
          <div className="flex justify-center gap-4">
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
            <span className="text-indigo-600 font-semibold cursor-pointer">
              Register for free
            </span>
          </p>
        </div>

        {/* Right Section - Image */}
        <div className="w-1/2 bg-indigo-50 flex flex-col items-center justify-center p-6 relative">
          <img
            src="src/assets/person2.png"
            alt="student"
            className="w-[300px] mb-6"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
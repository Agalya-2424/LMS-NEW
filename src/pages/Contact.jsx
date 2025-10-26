import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const Contact = () => {
  return (
   <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4 sm:p-6  mt-15">
  <div className="bg-white shadow-xl rounded-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden">
    
    {/* Left Section - Info */}
    <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-center text-center md:text-left">
      <h2 className="text-2xl sm:text-3xl font-serif text-blue-900 mb-4">
        Get in Touch
      </h2>
      <p className="text-gray-600 mb-6 text-sm sm:text-base">
        I'd like to hear from you! <br />
        If you have any inquiries or just want to say hi, please use the contact form!
      </p>

      {/* Email info */}
      <div className="flex items-center justify-center md:justify-start gap-2 mb-4 text-sm sm:text-base">
        <FontAwesomeIcon icon={faEnvelope} />
        <a href="mailto:yukaidu.doralice@gmail.com" className="text-gray-700 underline">
          skillupacademy@gmail.com
        </a>
      </div>

      {/* Social icons */}
      <div className="flex justify-center md:justify-start gap-4 mt-5 text-lg sm:text-xl">
        <FontAwesomeIcon icon={faInstagram} className="text-black cursor-pointer" />
        <FontAwesomeIcon icon={faFacebook} className="text-black cursor-pointer" />
        <FontAwesomeIcon icon={faLinkedin} className="text-black cursor-pointer" />
      </div>
    </div>

    {/* Right Section - Form */}
    <div className="w-full md:w-1/2 p-6 sm:p-10 bg-gray-50 flex flex-col justify-center mt-6 md:mt-0">
      <form className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-full sm:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-full sm:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <textarea
          placeholder="Message"
          rows="4"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          type="submit"
          className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-600 transition"
        >
          Send
        </button>
      </form>
    </div>

  </div>
</div>

  );
};

export default Contact;

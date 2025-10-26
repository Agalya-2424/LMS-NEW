import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 import navigate hook

const EnrollForm = () => {
  const navigate = useNavigate(); // 👈 initialize navigation

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    alert("✅ Enrollment successful!");
    navigate("/"); // 👈 redirect to home page after success
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-purple-50 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-lg w-full mt-2">
        <h2 className="text-2xl font-bold text-center text-blue-900 mt-7 mb-6">
          Enroll in Course
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="+91 98765 43210"
            />
          </div>

          {/* Course Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Course
            </label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">-- Choose a course --</option>

              <optgroup label="💻 Computer Science">
                <option value="html-css">HTML & CSS</option>
                <option value="js-basics">JavaScript Basics</option>
                <option value="reactjs">React JS</option>
                <option value="nodejs">Node JS</option>
                <option value="dsa">Data Structures</option>
              </optgroup>

              <optgroup label="📊 Business">
                <option value="ba">Business Analytics</option>
                <option value="finance">Finance 101</option>
                <option value="marketing">Marketing Fundamentals</option>
                <option value="entrepreneurship">Entrepreneurship</option>
                <option value="leadership">Leadership Skills</option>
              </optgroup>

              <optgroup label="🤖 AI & ML">
                <option value="python-ai">Python for AI</option>
                <option value="ml">Machine Learning Basics</option>
                <option value="deep">Deep Learning</option>
                <option value="nlp">NLP</option>
                <option value="cv">Computer Vision</option>
              </optgroup>

              <optgroup label="🎨 Design">
                <option value="ui">UI Design</option>
                <option value="ux">UX Principles</option>
                <option value="photoshop">Adobe Photoshop</option>
                <option value="illustrator">Adobe Illustrator</option>
                <option value="figma">Figma Basics</option>
              </optgroup>

              <optgroup label="🗣️ Language">
                <option value="english">English Grammar</option>
                <option value="business-english">Business English</option>
                <option value="french">French Language</option>
                <option value="spanish">Spanish Language</option>
                <option value="german">German Language</option>
              </optgroup>

              <optgroup label="📢 Marketing">
                <option value="seo">SEO Basics</option>
                <option value="social">Social Media Marketing</option>
                <option value="content">Content Marketing</option>
                <option value="email">Email Marketing</option>
                <option value="googleads">Google Ads</option>
              </optgroup>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message (Optional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Any special requirements?"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Enroll Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnrollForm;

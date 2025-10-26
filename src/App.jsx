import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Recognition from "./components/Recognition"; 
import VideoSection from "./components/Videosection";
import About from "./pages/About";
import PopularCourses from "./components/PopularCourses";
import Contact from "./pages/Contact"; 
import Login from "./pages/Login";
import CoursesPage from "./components/Courses";
import CoursePage from "./components/CoursePage";
import EnrollForm from "./pages/EnrollForm";
import ScrollToTop from "./components/ScrollToTop";
import SuccessStories from "./components/SuccessStories";
import Resources from "./components/Resources";

// Home component
const Home = () => {
  return (
    <>
      <Hero />
      <Recognition />
      <VideoSection /> 
      <PopularCourses />
    </>
  );
};

function AppContent() {
  const location = useLocation();

  // Hide footer only for admin dashboard
  const hideFooter =
  location.pathname.toLowerCase().startsWith("/admin/dashboard") ||
  location.pathname.toLowerCase().startsWith("/staff/dashboard") ||
  location.pathname.toLowerCase().startsWith("/student/dashboard");



  const hideNavbar =
  location.pathname.toLowerCase().startsWith("/admin/dashboard") ||
  location.pathname.toLowerCase().startsWith("/staff/dashboard") ||
  location.pathname.toLowerCase().startsWith("/student/dashboard");




  return (
    <div className="flex flex-col min-h-screen">

        {!hideNavbar && <Navbar />}
      <ScrollToTop />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/course" element={<CoursesPage />} />
          <Route path="/course/:subject" element={<CoursePage />} />
          <Route path="/enroll" element={<EnrollForm />} />
          <Route path="/success" element={<SuccessStories />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/staff/dashboard" element={<StaffDashboard />} />
          

        </Routes>
      </div>

      {/* Footer shown everywhere EXCEPT Admin Dashboard */}
      {!hideFooter && <Footer />}
      
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

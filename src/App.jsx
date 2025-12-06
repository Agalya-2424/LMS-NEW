import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentDashboard from "./pages/StudentDashboard";
import StudentCourses from "./pages/StudentCourses";
import StudentAssignments from "./pages/StudentAssignments";
import StudentMessages from "./pages/StudentMessages";
import StudentSettings from "./pages/StudentSettings";
import AdminDashboard from "./pages/AdminDashboard";
import AdminDashboardHome from "./pages/AdminDashboardHome";
import AdminEnrollment from "./pages/AdminEnrollment";
import AdminStudents from "./pages/AdminStudents";
import AdminCourses from "./pages/AdminCourses";
import MessagesPage from "./pages/MessagesPage";
import StaffMessages from "./pages/StaffMessages";
import StaffStudents from "./pages/StaffStudents";
import StaffCourses from "./pages/StaffCourses";
import StaffCreateCourse from "./pages/staffcreatecourse";
import StaffAssignmentsPage from "./pages/StaffAssignments";
import StaffQuizzes from "./pages/StaffQuizzes";
import StaffLiveClasses from "./pages/StaffLiveClasses";
import StaffSettings from "./pages/StaffSettings";
import SettingsPage from "./pages/SettingsPage";
import LogoutPage from "./pages/LogoutPage";
import StaffDashboard from "./pages/StaffDashboard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Recognition from "./components/Recognition"; 
import VideoSection from "./components/Videosection";
import About from "./pages/About";
import PopularCourses from "./components/PopularCourses";
import Contact from "./pages/Contact"; 
import Login from "./pages/Login";
import Register from "./pages/Register";
import CoursesPage from "./components/Courses";
import CoursePage from "./components/CoursePage";
import EnrollForm from "./pages/EnrollForm";
import PaymentPage from "./pages/PaymentPage";
import SuccessPage from "./pages/SuccessPage";
import ScrollToTop from "./components/ScrollToTop";
import SuccessStories from "./components/SuccessStories";
import Resources from "./components/Resources";
import Ebooks from "./pages/Ebooks";
import VideoTutorials from "./pages/VideoTutorials";
import Articles from "./pages/ArticlesBlogs";
import CareerResources from "./pages/CareerResources";
import SearchResults from "./pages/SearchResults";
import CommunityForums from "./pages/CommunityForums";
import ProtectedRoute from "./components/ProtectedRoute";
import WhatsAppButton from "./components/WhatsAppButton";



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
      <div className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/course" element={<CoursesPage />} />
          <Route path="/course/:subject" element={<CoursePage />} />
          <Route path="/enroll" element={<EnrollForm />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/success1" element={<SuccessPage />} />
          <Route path="/success" element={<SuccessStories />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/ebooks" element={<Ebooks />} />
          <Route path="/resources/video-tutorials" element={<VideoTutorials />} />
          <Route path="/resources/articles" element={<Articles />} />
          <Route path="/resources/career" element={<CareerResources />} />
          <Route path="/resources/community" element={<CommunityForums />} />
          <Route path="/contact" element={<Contact />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/home" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboardHome />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/students" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminStudents />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/enrollment" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminEnrollment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/courses" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminCourses />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/settings" 
            element={
              <ProtectedRoute requiredRole="admin">
                <SettingsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/messages" 
            element={
              <ProtectedRoute requiredRole="admin">
                <MessagesPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/dashboard/logout" 
            element={
              <ProtectedRoute requiredRole="admin">
                <LogoutPage />
              </ProtectedRoute>
            } 
          />

          {/* Protected Staff Routes */}
          <Route 
            path="/staff/dashboard" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/messages" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffMessages />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/students" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffStudents />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/courses" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffCourses />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/create-course" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffCreateCourse />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/assignments" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffAssignmentsPage/>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/quizzes" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffQuizzes />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/live-classes" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffLiveClasses />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/settings" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffSettings />
              </ProtectedRoute>
            } 
          />

          {/* Protected Student Routes */}
          <Route 
            path="/student/dashboard" 
            element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/dashboard/home" 
            element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/dashboard/courses" 
            element={
              <ProtectedRoute requiredRole="student">
                <StudentCourses />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/dashboard/assignments" 
            element={
              <ProtectedRoute requiredRole="student">
                <StudentAssignments />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/dashboard/messages" 
            element={
              <ProtectedRoute requiredRole="student">
                <StudentMessages />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/dashboard/settings" 
            element={
              <ProtectedRoute requiredRole="student">
                <StudentSettings />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff/dashboard/home" 
            element={
              <ProtectedRoute requiredRole="staff">
                <StaffDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route path="/search" element={<SearchResults />} />
          

        </Routes>
        <WhatsAppButton /> 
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

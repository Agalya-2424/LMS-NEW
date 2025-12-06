import React from "react";

const VideoSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
        
        {/* Block 1: Video Left, Text Right */}
        <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-10">
          <div className="w-full md:w-1/2">
            <video
              src="src/assets/video1.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
              Smarter Teaching, Better Learning
            </h2>
            <p className="text-gray-600 font-mono text-sm sm:text-base mb-4 sm:mb-6">
              SkillUp helps educators save time and focus on what matters most: student success.  
              Our platform makes course creation simple, so teachers spend less time on admin work.  
              Students get engaging, structured learning experiences that boost their confidence.  
              Together, we create a smarter, faster, and more impactful path to success.    
            </p>
            <button className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 w-full sm:w-auto">
              Learn More
            </button>
          </div>
        </div>

        {/* Block 2: Text Left, Video Right */}
        <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-10">
          <div className="w-full md:w-1/2 order-2 md:order-1 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
              Empowering Students Everywhere
            </h2>
            <p className="text-gray-600 font-mono text-sm sm:text-base mb-4 sm:mb-6">
              Our LMS provides flexible learning experiences across devices with ease.  
              Students can learn anytime, anywhere — whether on mobile, tablet, or desktop.  
              Teachers get powerful tools to track progress, assign tasks, and share resources.  
              With SkillUp, education becomes smarter, more engaging, and truly accessible.  
            </p>
            <button className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 w-full sm:w-auto">
              Get Started
            </button>
          </div>
          <div className="w-full md:w-1/2 order-1 md:order-2">
            <video
              src="src/assets/video2.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>

        {/* Block 3: Video Left, Text Right */}
        <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-10">
          <div className="w-full md:w-1/2">
            <video
              src="src/assets/video3.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
              Analytics That Drive Results
            </h2>
            <p className="text-gray-600 font-mono text-sm sm:text-base mb-4 sm:mb-6">
              Analytics that drive results and transform the way institutions measure success.  
              Get actionable insights into student performance, engagement, and progress.  
              Identify learning gaps early and make data-driven decisions with confidence.  
              With SkillUp Analytics, empower educators to continuously improve outcomes.  
            </p>
            <button className="bg-linear-to-r from-blue-900  to-blue-300 text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-md hover:bg-blue-700 w-full sm:w-auto">
              Explore Analytics
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;

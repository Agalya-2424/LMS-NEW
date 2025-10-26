import React from "react";
import bannerImg from "../assets/person3.png"; // 🔹 Right side image


const About = () => {
  return (
    <div className="bg-white">
      {/* Banner Section */}
      <section className="relative bg-gradient-to-r from-indigo-900 to-black text-white pt-24 md:pt-28">

        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Side Text */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-snug mb-6">
              We're here to <br />
              help you <span className="text-green-400">thrive.</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300">
              Sure, there are a lot of EdTech companies to choose from,  
              but we promise you haven’t met one quite like us.
            </p>
          </div>

          {/* Right Side Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={bannerImg}
              alt="About Banner"
              className="w-[250px] sm:w-[300px] md:w-[380px] lg:w-[450px] object-cover pt-4 md:pt-8"
            />
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            We aim to make learning simple, engaging, and effective for every student. <br />
            Helping educators focus on teaching while technology handles the rest. <br />
            Creating a platform that inspires curiosity and lifelong learning. <br />
            Every learner deserves access to quality education, anytime, anywhere.
          </p>
        </div>
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">Our Vision</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            To become the go-to platform for seamless, modern learning. <br />
            Empowering students and educators to achieve their full potential. <br />
            Bringing technology and education together for smarter learning. <br />
            A world where learning is flexible, inclusive, and inspiring.
          </p>
        </div>
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">Our Values</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            We are committed to integrity, innovation, and excellence. <br />
            Creating a supportive environment for learners and educators. <br />
            Encouraging collaboration and growth in every step of learning. <br />
            Delivering meaningful and high-quality educational experiences.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6 ">Our Story</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-sm sm:text-base">
            Launched in 2025, <span className="font-semibold text-blue-900">SkillUp</span> was
            created with one simple goal: to make learning simple, engaging, and accessible 
            for everyone. We noticed students and educators struggling with scattered 
            resources, and that’s when the idea was born — a single platform that 
            brings everything together in one place.
          </p>
          <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto mt-4 text-sm sm:text-base">
            Today, we’re building an ecosystem that empowers learners, supports educators, 
            and shapes the future of education with technology, innovation, and collaboration 
            at its core.
          </p>
        </div>
      </section>

      
    </div>
  );
};

export default About;

import React from "react";

import award1 from "../assets/award1.png";
import award2 from "../assets/award2.png";
import award3 from "../assets/award3.png";
import award4 from "../assets/award4.png";
import award5 from "../assets/award5.png";

const Recognition = () => {
  return (
    <section className="bg-blue-50 py-16">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-10">
          Industry Recognition for SkillUp LMS Software
        </h2>

        {/* Awards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center justify-center">
          <img src={award1} alt="Award 1" className="mx-auto h-16 sm:h-20 md:h-24 object-contain" />
          <img src={award2} alt="Award 2" className="mx-auto h-16 sm:h-20 md:h-24 object-contain" />
          <img src={award3} alt="Award 3" className="mx-auto h-16 sm:h-20 md:h-24 object-contain" />
          <img src={award4} alt="Award 4" className="mx-auto h-16 sm:h-20 md:h-24 object-contain" />
          <img src={award5} alt="Award 5" className="mx-auto h-16 sm:h-20 md:h-24 object-contain" />
        </div>

        {/* Bottom Text */}
        <p className="text-gray-700 mt-10 text-base sm:text-lg">
          Learn why leading institutions are moving to{" "}
          <span className="font-semibold text-blue-900">SkillUp</span>
        </p>
      </div>
    </section>
  );
};

export default Recognition;

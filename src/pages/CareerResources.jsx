import React from "react";
import { careerData } from "../components/careerData";

const CareerResources = () => {
  return (
    <div className="min-h-screen bg-blue-50 p-10">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-800 mt-15">
        💼 Career Resources
      </h1>

      {Object.entries(careerData).map(([category, items]) => (
        <div key={category} className="mb-10">
          <h2 className="text-2xl font-semibold text-blue-700 mb-5 capitalize">
            {category.replace("-", " ")}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-2xl p-5 hover:shadow-xl transition"
              >
                <h3 className="text-lg font-semibold text-blue-600 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-900 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors"
                >
                  View Resource
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CareerResources;

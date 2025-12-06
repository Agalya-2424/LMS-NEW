// src/pages/ArticlesBlogs.jsx

import React from "react";
import { articlesData } from "../components/articlesData";

const ArticlesBlogs = () => {
  return (
    <div className="min-h-screen bg-blue-50 p-10">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-800 mt-15">
        📝 Articles & Blogs
      </h1>

      {/* Loop through each category */}
      {Object.entries(articlesData).map(([category, articles]) => (
        <div key={category} className="mb-10">
          <h2 className="text-2xl font-semibold text-blue-700 mb-5 capitalize">
            {category.replace("-", " ")}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-2xl p-5 hover:shadow-xl transition flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-blue-600 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{article.desc}</p>
                </div>
                <div className="flex justify-center">
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-900 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors"
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArticlesBlogs;

import React from "react";
import { videoData } from "../components/videoData";

const VideoTutorials = () => {
  return (
    <div className="min-h-screen bg-blue-50 p-10">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-800 mt-15" >
        🎥 Video Tutorials
      </h1>

      {/* Loop through each category */}
      {Object.entries(videoData).map(([category, videos]) => (
        <div key={category} className="mb-10">
          <h2 className="text-2xl font-semibold text-blue-700 mb-5 capitalize">
            {category.replace("-", " ")}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-2xl p-5 hover:shadow-xl transition"
              >
                <iframe
                  className="w-full h-48 rounded-lg mb-3"
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <h3 className="text-lg font-semibold text-blue-600 mb-1">
                  {video.title}
                </h3>
                <p className="text-gray-600 text-sm">{video.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoTutorials;

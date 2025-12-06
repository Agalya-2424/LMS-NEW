import React from "react";

import { BookOpen, Video, FileText, Briefcase, Users } from "lucide-react";

const resources = [
  {
    id: 1,
    title: "E-Books & PDFs",
    description: "Download free study materials, guides, and reference PDFs to support your learning.",
    icon: <BookOpen className="w-10 h-10 text-blue-700" />,
    link:  "/resources/ebooks",
  },
  {
    id: 2,
    title: "Video Tutorials",
    description: "Access short lessons, recorded workshops, and explainer videos to boost your skills.",
    icon: <Video className="w-10 h-10 text-blue-700" />,
    link: "/resources/video-tutorials",
  },
  {
    id: 3,
    title: "Articles & Blogs",
    description: "Read expert-written articles, career tips, and industry news to stay updated.",
    icon: <FileText className="w-10 h-10 text-blue-700" />,
    link: "/resources/articles",
  },
  {
    id: 4,
    title: "Career Resources",
    description: "Get resume templates, interview questions, and job preparation guides.",
    icon: <Briefcase className="w-10 h-10 text-blue-700" />,
    link: "/resources/career",
  },
  {
    id: 5,
    title: "Community & Forums",
    description: "Join our learning community, share ideas, and discuss topics with peers.",
    icon: <Users className="w-10 h-10 text-blue-700" />,
    link: "/resources/community",
  },
];

const Resources = () => {
  return (
    <div className="min-h-screen bg-blue-50 py-16 px-6 md:px-16">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-900 mb-6 sm:mb-12 mt-8">
        Learning Resources
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 sm:mb-16 text-sm sm:text-base">
        Explore free study materials, video tutorials, articles, and career resources curated to support your learning journey.
      </p>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center hover:scale-105 transition-transform"
          >
            <div className="flex justify-center mb-4">{resource.icon}</div>
            <h3 className="text-lg sm:text-xl font-semibold text-blue-900 mb-2">{resource.title}</h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">{resource.description}</p>
            <a
              href={resource.link}
              className="inline-block bg-linear-to-r bg-blue-900 to-blue-400 text-white px-4 sm:px-5 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              Explore  
              
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;

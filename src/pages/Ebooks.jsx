import React, { useState } from "react";
import ebooksData from "../components/ebooksData";

const Ebooks = () => {
  const [preview, setPreview] = useState(null);

  return (
    <div className="min-h-screen bg-blue-50 py-16 px-6 md:px-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-8 text-center mt-5">
        E-Books & PDFs
      </h2>
      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Browse and download free study materials, notes, and guides.
      </p>

      {/* Loop through each category */}
      {Object.keys(ebooksData).map((category) => (
        <div key={category} className="mb-12">
          <h3 className="text-2xl font-semibold text-blue-800 capitalize mb-6 text-center">
            {category.replace("-", " ")}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ebooksData[category].map((book, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl transition"
              >
                <img
                  src={book.thumbnail}
                  alt={book.title}
                  className="w-24 h-24 mx-auto mb-4 rounded-lg"
                />
                <h4 className="text-lg font-semibold text-blue-900 mb-2">
                  {book.title}
                </h4>
                <p className="text-gray-600 text-sm mb-4">{book.desc}</p>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setPreview(book)}
                    className="px-4 py-2 rounded-full bg-blue-700 text-white hover:bg-blue-800"
                  >
                    Preview
                  </button>
                  <a
                    href={book.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-blue-900 text-white hover:bg-blue-800"
                  >
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Preview Modal */}
      {preview && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setPreview(null)}
        >
          <div
            className="bg-white rounded-xl shadow-lg max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-semibold text-blue-900">{preview.title}</h3>
              <button
                onClick={() => setPreview(null)}
                className="bg-gray-100 px-3 py-1 rounded-md"
              >
                Close
              </button>
            </div>
            <iframe
              src={preview.fileUrl}
              className="w-full h-[80vh]"
              title={preview.title}
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ebooks;

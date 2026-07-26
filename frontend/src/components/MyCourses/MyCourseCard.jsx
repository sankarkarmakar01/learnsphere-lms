import React, { useState } from "react";

const MyCourseCard = ({ course }) => {
  const [showVideoModal, setShowVideoModal] = useState(false);

  const handlePlayClick = () => {
    setShowVideoModal(true);
  };

  const handleCloseModal = () => {
    setShowVideoModal(false);
  };

  return (
    <>
      {/* Course Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h2 className="text-xl font-semibold mb-1">{course.title}</h2>
          <p className="text-gray-600 mb-1">By: {course.createdBy}</p>
          <p className="text-green-600 font-bold mb-1">₹{course.price}</p>
          <p className="text-sm text-gray-500 mb-3">
            Purchased on: {new Date(course.purchasedAt).toLocaleDateString()}
          </p>
          <div className="flex justify-between mt-4">
            <button
              onClick={handlePlayClick}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition duration-200"
            >
              Play Course
            </button>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfhwaSbzSSYk6QZIfa2S38YwVSA6cTPJRaWQj-I5MtPrY2DeQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition duration-200 text-center font-medium"
            >
              Get Certificate
            </a>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
          <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
            <button
              onClick={handleCloseModal}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 text-2xl z-50"
            >
              ✕
            </button>
            <div className="w-full h-full flex items-center justify-center">
              <video
                controls
                autoPlay
                muted
                controlsList="nodownload"
                className="w-full h-full object-contain"
                src={course.video}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyCourseCard;

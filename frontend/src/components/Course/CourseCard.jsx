import React from "react";
import { FiClock, FiUser, FiTrash2 } from "react-icons/fi";
import { FaIndianRupeeSign, FaStar } from "react-icons/fa6";
import { Link } from "react-router-dom";
import axios from "axios";
import { MdOutlineDateRange } from "react-icons/md";

const CourseCard = ({ course, index, isAdmin, onDelete }) => {
  const imageUrl = course.image.startsWith("http")
    ? course.image
    : `${window.BACKEND_URL}/uploads/${course.image}`;

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const response = await axios.delete(
        `${window.BACKEND_URL}/api/delete-course/${course._id}`
      );

      if (response.data.success && onDelete) {
        onDelete(course._id);
      }
      window.location.reload();
    } catch (error) {
      console.error("Error deleting course:", error);
      alert("Failed to delete course. Please try again.");
    }
  };

  const createdDate = () => {
    try {
      if (!course?.createdAt) {
        return "Unknown Date";
      }
      const dateTime = course.createdAt;
      const dateObj = new Date(dateTime);
      if (isNaN(dateObj.getTime())) {
        return "Unknown Date";
      }
      const day = String(dateObj.getUTCDate()).padStart(2, "0");
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const month = monthNames[dateObj.getUTCMonth()];
      const year = dateObj.getUTCFullYear();
      return `${day} ${month}, ${year}`;
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Unknown Date";
    }
  };



  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out border border-gray-100 flex flex-col h-full max-w-sm sm:max-w-md md:max-w-lg">
      {/* Image Section */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80";
          }}
        />
        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-full backdrop-blur-sm bg-opacity-90">
          {course.category}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Date */}
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <MdOutlineDateRange className="mr-1.5 text-blue-500" />
          <span>{createdDate()}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
          {course.description}
        </p>
        <div className="mb-4 flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700">Rating:</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => {
              const rating = course.rating || 0;
              const fullStars = Math.floor(rating);
              const hasHalfStar = rating - fullStars >= 0.5;
              return (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < fullStars
                      ? "text-yellow-400"
                      : i === fullStars && hasHalfStar
                      ? "text-yellow-400 opacity-50"
                      : "text-gray-300"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.375 2.45a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.375-2.45a1 1 0 00-1.175 0l-3.375 2.45c-.784.57-1.838-.197-1.54-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.59 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
                </svg>
              );
            })}
            <span className="ml-2 text-sm text-gray-600 font-medium">
              ({(course.rating || 0).toFixed(1)})
            </span>
          </div>
        </div>

        {/* Meta Information */}
        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <FiUser className="mr-1.5 text-blue-500" />
            <span>{course.createdBy}</span>
          </div>
          <div className="flex items-center font-semibold text-blue-600">
            <FaIndianRupeeSign className="mr-1" />
            <span>{course.price}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex gap-3">
          <Link
            to={`/course-details/${index}`}
            className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-lg transition-colors duration-200 font-medium flex items-center justify-center"
          >
            View Details
          </Link>
          {isAdmin && (
            <button
              onClick={handleDelete}
              className="py-2.5 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 font-medium flex items-center justify-center"
              title="Delete course"
            >
              <FiTrash2 className="mr-1.5" size={16} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

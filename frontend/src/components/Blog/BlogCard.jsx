import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";

const BlogCard = ({ blog, onDelete }) => {
  const { user } = useContext(AuthContext);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${window.BACKEND_URL}/api/blogs/${blog.id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      if (onDelete) {
        onDelete(blog.id);
      }
    } catch (err) {
      console.error("Error deleting blog:", {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status,
      });
      const errorMessage =
        err.response?.data?.message ||
        "Failed to delete blog post. Please try again.";
      alert(errorMessage);
    }
  };

  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group flex flex-col h-[480px]">
      <div className="relative overflow-hidden h-48 flex-shrink-0">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          src={blog.image}
          alt={blog.title}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {blog.category || "Technology"}
        </span>
      </div>
      <div className="px-6 py-4 flex flex-col flex-grow">
        <div className="font-bold text-xl mb-2 text-gray-800 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
          {blog.title}
        </div>
        <p className="text-gray-600 text-base mb-4 line-clamp-3 flex-grow">
          {blog.description}
        </p>
        <div className="flex justify-between items-center text-sm mt-auto">
          <span className="text-gray-500">
            {new Date(blog.createdAt).toLocaleDateString()}
          </span>
          <span className="font-medium text-gray-700">By {blog.author}</span>
        </div>
      </div>
      <div className="px-6 pb-4 flex space-x-3">
        <Link
          to={`/blog/${blog.id}`}
          onClick={handleClick}
          className="inline-flex items-center justify-center flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Read More
          <svg
            className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
        {user?.role === "admin" && (
          <button
            onClick={() => {
              handleDelete();
              window.location.reload();
            }}
            className="inline-flex items-center justify-center flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Delete
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 4v12m4-12v12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default BlogCard;

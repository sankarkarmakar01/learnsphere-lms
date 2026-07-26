import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FiUpload,
  FiClock,
  FiBook,
  FiUser,
  FiPlusCircle,
  FiType,
  FiAlignLeft,
  FiInfo,
  FiLayout,
  FiStar,
  FiVideo,
} from "react-icons/fi";
import Footer from "../Footer";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { BsBookmarkCheck } from "react-icons/bs";

const CreateCourse = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    duration: "",
    category: "",
    createdBy: "",
    level: "Beginner",
    rating: "",
    lessons: "",
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [video, setVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const categories = [
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Machine Learning",
    "Web Design",
    "Graphics Design",
    "Business",
    "Marketing",
    "Photography",
    "Videography",
    "Social Media Managment",
  ];

  const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "price" ||
        name === "duration" ||
        name === "rating" ||
        name === "lessons"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be less than 5MB");
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0]; // Fix: Use the first file
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        setError("Video size must be less than 50MB");
        return;
      }
      setVideo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.price < 0) {
      setError("Price cannot be negative");
      setLoading(false);
      return;
    }
    if (formData.duration < 1) {
      setError("Duration must be at least 1 week");
      setLoading(false);
      return;
    }
    if (formData.rating < 0 || formData.rating > 5) {
      setError("Rating must be between 0 and 5");
      setLoading(false);
      return;
    }
    if (formData.lessons < 1) {
      setError("Number of lessons must be at least 1");
      setLoading(false);
      return;
    }

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("price", Number(formData.price));
      formDataToSend.append("duration", Number(formData.duration));
      formDataToSend.append("category", formData.category);
      formDataToSend.append("createdBy", formData.createdBy);
      formDataToSend.append("level", formData.level);
      formDataToSend.append("rating", Number(formData.rating));
      formDataToSend.append("lessons", Number(formData.lessons));

      if (image) {
        formDataToSend.append("profileImage", image);
      }
      if (video) {
        formDataToSend.append("courseVideo", video);
      }

      const response = await axios.post(
        window.BACKEND_URL + "/api/create-course",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 201 || response.status === 200) {
        navigate("/instructor-dashboard");
      }
    } catch (err) {
      console.error("Error details:", err.response?.data);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to create course"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-blue-100 via-purple-50 to-white py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 transform transition-all duration-700 ease-out animate-slide-in-down">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse">
              Create Your Masterpiece Course
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up delay-200">
              Inspire and educate learners worldwide with a course that reflects
              your unique expertise.
            </p>
          </div>

          <div className="bg-white shadow-2xl rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-4xl transform hover:-translate-y-2">
            {error && (
              <div className="bg-red-100 border-l-4 border-red-600 p-5 mb-8 animate-pulse">
                <div className="flex items-center">
                  <svg
                    className="h-6 w-6 text-red-600 mr-3"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-base text-red-800 font-medium">{error}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Left Column */}
                <div className="space-y-8">
                  {/* Instructor Information */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <h3 className="text-xl font-semibold text-blue-900 flex items-center mb-5">
                      <FiUser className="mr-3 text-blue-600 text-2xl animate-bounce" />
                      Instructor Details
                    </h3>
                    <div className="relative group">
                      <label
                        htmlFor="createdBy"
                        className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                      >
                        Instructor Name
                      </label>
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                        <FiUser className="h-6 w-6" />
                      </div>
                      <input
                        type="text"
                        id="createdBy"
                        name="createdBy"
                        value={formData.createdBy}
                        onChange={handleChange}
                        className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 shadow-sm"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  {/* Course Information */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <h3 className="text-xl font-semibold text-blue-900 flex items-center mb-5">
                      <FiInfo className="mr-3 text-blue-600 text-2xl animate-bounce" />
                      Course Information
                    </h3>
                    <div className="relative group mb-6">
                      <label
                        htmlFor="title"
                        className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                      >
                        Course Title
                      </label>
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                        <FiType className="h-6 w-6" />
                      </div>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 shadow-sm"
                        placeholder="e.g. Mastering React Hooks"
                        required
                      />
                    </div>
                    <div className="relative group">
                      <label
                        htmlFor="description"
                        className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                      >
                        Course Description
                      </label>
                      <div className="absolute top-10 left-4 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                        <FiAlignLeft className="h-6 w-6" />
                      </div>
                      <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 min-h-[160px] hover:border-blue-300 shadow-sm"
                        placeholder="Describe your course in detail..."
                        required
                      />
                    </div>
                  </div>

                  {/* Course Level */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <h3 className="text-xl font-semibold text-blue-900 flex items-center mb-5">
                      <FiLayout className="mr-3 text-blue-600 text-2xl animate-bounce" />
                      Course Level
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {levels.map((level) => (
                        <div
                          key={level}
                          className="flex items-center p-4 rounded-lg bg-white shadow-sm transition-all duration-300 hover:bg-blue-50 hover:shadow-md transform hover:-translate-y-0.5"
                        >
                          <input
                            id={`level-${level}`}
                            name="level"
                            type="radio"
                            value={level}
                            checked={formData.level === level}
                            onChange={handleChange}
                            className="h-5 w-5 text-blue-600 border-gray-300 focus:ring-blue-500 transition-all duration-300"
                          />
                          <label
                            htmlFor={`level-${level}`}
                            className="ml-3 block text-base font-medium text-gray-700 cursor-pointer transition-all duration-300 hover:text-blue-600"
                          >
                            {level}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                  {/* Image Upload */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ">
                    <h3 className="text-xl font-semibold text-blue-900 flex items-center mb-5">
                      <FiUpload className="mr-3 text-blue-600 text-2xl animate-bounce" />
                      Course Thumbnail
                    </h3>
                    <label
                      htmlFor="profileImage"
                      className={`relative cursor-pointer flex flex-col items-center justify-center rounded-xl border-2 border-dashed ${
                        imagePreview ? "border-blue-400" : "border-gray-300"
                      } p-8 bg-white hover:bg-blue-50 transition-all duration-500 transform hover:scale-[1.02]`}
                    >
                      {imagePreview ? (
                        <div className="relative w-full overflow-hidden rounded-lg group">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-64 object-cover rounded-lg transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                              <FiUpload className="mx-auto h-10 w-10" />
                              <span className="mt-3 block text-base font-semibold">
                                Change Image
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center space-y-3 text-center transition-all duration-500 group-hover:scale-105">
                          <FiUpload className="h-12 w-12 text-gray-400 group-hover:text-blue-500 transition-colors duration-300" />
                          <div className="flex text-base text-gray-600">
                            <span className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-300">
                              Upload a file
                            </span>
                            <p className="pl-2">or drag and drop</p>
                          </div>
                          <p className="text-sm text-gray-500">
                            PNG, JPG, GIF up to 5MB
                          </p>
                        </div>
                      )}
                      <input
                        id="profileImage"
                        name="profileImage"
                        type="file"
                        onChange={handleImageChange}
                        className="sr-only"
                        accept="image/*"
                      />
                    </label>
                  </div>

                  {/* Video Upload */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <h3 className="text-xl font-semibold text-blue-900 flex items-center mb-5">
                      <FiVideo className="mr-3 text-blue-600 text-2xl animate-bounce" />
                      Course Video
                    </h3>
                    <label
                      htmlFor="courseVideo"
                      className={`relative cursor-pointer flex flex-col items-center justify-center rounded-xl border-2 border-dashed ${
                        videoPreview ? "border-blue-400" : "border-gray-300"
                      } p-8 bg-white hover:bg-blue-50 transition-all duration-500 transform hover:scale-[1.02]`}
                    >
                      {videoPreview ? (
                        <div className="relative w-full overflow-hidden rounded-lg group">
                          <video
                            src={videoPreview}
                            className="w-full h-64 object-cover rounded-lg"
                            controls
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                              <FiVideo className="mx-auto h-10 w-10" />
                              <span className="mt-3 block text-base font-semibold">
                                Change Video
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center space-y-3 text-center transition-all duration-500 group-hover:scale-105">
                          <FiVideo className="h-12 w-12 text-gray-400 group-hover:text-blue-500 transition-colors duration-300" />
                          <div className="flex text-base text-gray-600">
                            <span className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-300">
                              Upload a video
                            </span>
                            <p className="pl-2">or drag and drop</p>
                          </div>
                          <p className="text-sm text-gray-500">
                            MP4, MOV up to 50MB
                          </p>
                        </div>
                      )}
                      <input
                        id="courseVideo"
                        name="courseVideo"
                        type="file"
                        onChange={handleVideoChange}
                        className="sr-only"
                        accept="video/*"
                      />
                    </label>
                  </div>

                  {/* Course Details */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <h3 className="text-xl font-semibold text-blue-900 flex items-center mb-5">
                      <FiBook className="mr-3 text-blue-600 text-2xl animate-bounce" />
                      Course Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      <div className="relative group">
                        <label
                          htmlFor="price"
                          className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                        >
                          Price (INR)
                        </label>
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                          <FaIndianRupeeSign className="h-6 w-6" />
                        </div>
                        <input
                          type="number"
                          id="price"
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 shadow-sm"
                          placeholder="e.g. 2999"
                          min="0"
                          step="1"
                          required
                        />
                      </div>
                      <div className="relative group">
                        <label
                          htmlFor="duration"
                          className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                        >
                          Duration (weeks)
                        </label>
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                          <FiClock className="h-6 w-6" />
                        </div>
                        <input
                          type="number"
                          id="duration"
                          name="duration"
                          value={formData.duration}
                          onChange={handleChange}
                          className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 shadow-sm"
                          placeholder="e.g. 8"
                          min="1"
                          required
                        />
                      </div>
                      <div className="relative group">
                        <label
                          htmlFor="lessons"
                          className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                        >
                          Lessons (min. 1)
                        </label>
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                          <BsBookmarkCheck className="h-6 w-6" />
                        </div>
                        <input
                          type="number"
                          id="lessons"
                          name="lessons"
                          value={formData.lessons}
                          onChange={handleChange}
                          className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 shadow-sm"
                          placeholder="e.g. 4"
                          min="1"
                          step="1"
                          required
                        />
                      </div>
                      <div className="relative group">
                        <label
                          htmlFor="rating"
                          className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                        >
                          Initial Rating (0-5)
                        </label>
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                          <FiStar className="h-6 w-6" />
                        </div>
                        <input
                          type="number"
                          id="rating"
                          name="rating"
                          value={formData.rating}
                          onChange={handleChange}
                          className="block w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 shadow-sm"
                          placeholder="e.g. 4.5"
                          min="0"
                          max="5"
                          step="0.1"
                          required
                        />
                      </div>
                    </div>
                    <div className="relative group">
                      <label
                        htmlFor="category"
                        className="block text-sm font-medium text-gray-700 mb-2 transition-all duration-300 group-hover:text-blue-600"
                      >
                        Category
                      </label>
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 mt-8 pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300">
                        <FiBook className="h-6 w-6" />
                      </div>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="block w-full pl-12 pr-10 py-4 text-gray-900 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-all duration-300 hover:border-blue-300 shadow-sm"
                        required
                      >
                        <option value="" disabled>
                          Select a category
                        </option>
                        {categories.map((cat) => (
                          <option
                            key={cat}
                            value={cat}
                            className="py-3 text-base"
                          >
                            {cat}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 mt-8 pointer-events-none">
                        <svg
                          className="h-6 w-6 text-gray-400 transition-colors duration-300 group-hover:text-blue-500"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-12 animate-fade-in-up delay-300">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center px-8 py-4 rounded-xl text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-500 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-6 w-6 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Creating Your Course...
                    </>
                  ) : (
                    <>
                      <FiPlusCircle className="mr-3 h-6 w-6 transition-transform duration-500 group-hover:rotate-90" />
                      Publish Course
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CreateCourse;

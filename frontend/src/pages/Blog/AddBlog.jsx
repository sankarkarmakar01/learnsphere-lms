import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaPlus,
  FaCheck,
  FaExclamationTriangle,
  FaSpinner,
  FaUser,
  FaBriefcase,
  FaHeading,
  FaAlignLeft,
  FaImage,
  FaTags,
  FaFolder,
  FaArrowRight,
  FaBlog,
} from "react-icons/fa";

const AddBlog = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    author: "",
    authorProfession: "",
    image: "",
    category: "",
    tags: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const blogData = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
      };
      await axios.post(window.BACKEND_URL + "/api/blogs", blogData);
      setSuccess("Blog created successfully!");
      setTimeout(() => {
        navigate("/blog");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create blog. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "Technology",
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
    "Life",
    "Social Work",
    "Others"
  ];

  const professionOptions = [
    "Web Developer",
    "Data Scientist",
    "UI/UX Designer",
    "Product Manager",
    "Content Writer",
    "DevOps Engineer",
    "Other",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 px-4 py-12 flex items-center justify-center animate-fade-in">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-6 sm:p-10 transform transition-all duration-500 hover:shadow-3xl hover:-translate-y-1">
        {/* Animated Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white text-center p-5 rounded-2xl mb-8 shadow-lg animate-slide-in-down">
          <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
            <FaPlus className="text-yellow-300 animate-bounce" />
            <span className="animate-pulse">Create New Blog Post</span>
            <FaBlog className="text-blue-200 animate-bounce" />
          </h2>
        </div>

        {/* Animated Alerts */}
        {success && (
          <div className="mb-6 p-4 bg-emerald-100 border-l-4 border-emerald-500 text-emerald-700 rounded-lg flex items-center animate-fade-in-up">
            <FaCheck className="mr-3 text-emerald-500 text-xl animate-bounce" />
            <span className="font-medium">{success}</span>
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-rose-100 border-l-4 border-rose-500 text-rose-700 rounded-lg flex items-center animate-shake">
            <FaExclamationTriangle className="mr-3 text-rose-500 text-xl animate-pulse" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Form with Animated Sections */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Author Field */}
          <div className="animate-fade-in-up animate-delay-100">
            <label
              htmlFor="author"
              className="block text-sm font-semibold text-purple-700 mb-1 transition-all duration-300 hover:text-purple-900"
            >
              <div className="flex items-center gap-2">
                <FaUser className="text-purple-500 animate-pulse" />
                <span>Author Name</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-purple-400 group-hover:text-purple-600 transition-colors duration-300">
                <FaUser />
              </div>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="pl-10 w-full py-3 border border-purple-200 rounded-xl bg-purple-50 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 group-hover:border-purple-400 group-hover:shadow-md"
              />
            </div>
          </div>

          {/* Author Profession Field */}
          <div className="animate-fade-in-up animate-delay-200">
            <label
              htmlFor="authorProfession"
              className="block text-sm font-semibold text-blue-700 mb-1 transition-all duration-300 hover:text-blue-900"
            >
              <div className="flex items-center gap-2">
                <FaBriefcase className="text-blue-500 animate-pulse" />
                <span>Author Profession</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-blue-400 group-hover:text-blue-600 transition-colors duration-300">
                <FaBriefcase />
              </div>
              <select
                name="authorProfession"
                value={formData.authorProfession}
                onChange={handleChange}
                className="pl-10 w-full py-3 border border-blue-200 rounded-xl bg-blue-50 text-blue-900 focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-md"
              >
                <option value="" disabled>
                  Select a profession
                </option>
                {professionOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400 group-hover:text-blue-600 pointer-events-none transition-colors duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {/* Title Field */}
          <div className="animate-fade-in-up animate-delay-300">
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-cyan-700 mb-1 transition-all duration-300 hover:text-cyan-900"
            >
              <div className="flex items-center gap-2">
                <FaHeading className="text-cyan-500 animate-pulse" />
                <span>Blog Title</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-cyan-400 group-hover:text-cyan-600 transition-colors duration-300">
                <FaHeading />
              </div>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter blog title"
                className="pl-10 w-full py-3 border border-cyan-200 rounded-xl bg-cyan-50 placeholder-cyan-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-md"
              />
            </div>
          </div>

          {/* Description Field */}
          <div className="animate-fade-in-up animate-delay-400">
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-indigo-700 mb-1 transition-all duration-300 hover:text-indigo-900"
            >
              <div className="flex items-center gap-2">
                <FaAlignLeft className="text-indigo-500 animate-pulse" />
                <span>Description</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute left-3 top-4 pointer-events-none text-indigo-400 group-hover:text-indigo-600 transition-colors duration-300">
                <FaAlignLeft />
              </div>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Enter a detailed description of your blog post"
                className="pl-10 w-full py-3 border border-indigo-200 rounded-xl bg-indigo-50 placeholder-indigo-400 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 group-hover:border-indigo-400 group-hover:shadow-md"
              />
            </div>
          </div>

          {/* Image URL Field */}
          <div className="animate-fade-in-up animate-delay-500">
            <label
              htmlFor="image"
              className="block text-sm font-semibold text-purple-700 mb-1 transition-all duration-300 hover:text-purple-900"
            >
              <div className="flex items-center gap-2">
                <FaImage className="text-purple-500 animate-pulse" />
                <span>Image URL</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-purple-400 group-hover:text-purple-600 transition-colors duration-300">
                <FaImage />
              </div>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                placeholder="https://example.com/image.jpg"
                className="pl-10 w-full py-3 border border-purple-200 rounded-xl bg-purple-50 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 group-hover:border-purple-400 group-hover:shadow-md"
              />
            </div>
          </div>

          {/* Category Field */}
          <div className="animate-fade-in-up animate-delay-600">
            <label
              htmlFor="category"
              className="block text-sm font-semibold text-blue-700 mb-1 transition-all duration-300 hover:text-blue-900"
            >
              <div className="flex items-center gap-2">
                <FaFolder className="text-blue-500 animate-pulse" />
                <span>Category</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-blue-400 group-hover:text-blue-600 transition-colors duration-300">
                <FaFolder />
              </div>
              {/* <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Technology, Lifestyle"
                className="pl-10 w-full py-3 border border-blue-200 rounded-xl bg-blue-50 placeholder-blue-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-md"
              /> */}

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="pl-10 w-full text-blue-400 py-3 border border-blue-200 rounded-xl bg-blue-50 placeholder-blue-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-md"
                required
              >
                <option className="text-blue-400" value="" disabled>
                  Select a category
                </option>
                {categories.map((cat) => (
                  <option
                    key={cat}
                    value={cat}
                    className="py-3 text-base text-blue-400"
                  >
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tags Field */}
          <div className="animate-fade-in-up animate-delay-700">
            <label
              htmlFor="tags"
              className="block text-sm font-semibold text-cyan-700 mb-1 transition-all duration-300 hover:text-cyan-900"
            >
              <div className="flex items-center gap-2">
                <FaTags className="text-cyan-500 animate-pulse" />
                <span>Tags (comma separated)</span>
              </div>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-cyan-400 group-hover:text-cyan-600 transition-colors duration-300">
                <FaTags />
              </div>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g., react, javascript, web-development"
                className="pl-10 w-full py-3 border border-cyan-200 rounded-xl bg-cyan-50 placeholder-cyan-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-md"
              />
            </div>
          </div>

          {/* Enhanced Submit Button */}
          <div className="animate-fade-in-up animate-delay-800">
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center gap-3 py-4 px-6 text-white font-bold rounded-xl transition-all duration-500 shadow-lg group ${
                loading
                  ? "bg-gradient-to-r from-blue-400 to-blue-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 hover:shadow-xl hover:-translate-y-1 transform hover:scale-101"
              }`}
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin text-xl" />
                  <span>Creating Blog...</span>
                </>
              ) : (
                <>
                  <FaPlus className="text-xl transition-transform duration-500 group-hover:rotate-90" />
                  <span>Create Blog Post</span>
                  <FaArrowRight className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;

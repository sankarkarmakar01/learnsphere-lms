import React, { useContext, useEffect, useState } from "react";
import { FiPlusCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const BlogSection = () => {
  const { user } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const dashboardResponse = await axios.get(
          window.BACKEND_URL + "/api/dashboard",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        if (dashboardResponse.data.userId.role === "admin") {
          setIsAdmin(true);
        }
        const blogsResponse = await axios.get(
          window.BACKEND_URL + "/api/blogs",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setBlogs(blogsResponse.data.data.blogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setError("Failed to fetch blogs");
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchBlogs();
  }, [user]);

  const handleBlogDelete = async (blogId) => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await axios.delete(`${window.BACKEND_URL}/api/blogs/${blogId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setBlogs(blogs.filter((blog) => blog.id !== blogId));
      setSuccess("Blog deleted successfully!");
    } catch (error) {
      console.error("Error deleting blog:", error);
      setError(error.response?.data?.message || "Failed to delete blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-gray-100 px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h2 className="text-4xl mb-10 text-center font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          All Blogs
        </h2>
        {isAdmin && (
          <Link
            to="/create-blog"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <FiPlusCircle className="mr-2" />
            Create New Blog
          </Link>
        )}
      </div>
      {success && (
        <div className="bg-green-100 border-l-4 border-green-600 p-4 mb-8 rounded-lg">
          <p className="text-green-800 font-medium">{success}</p>
        </div>
      )}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-600 p-4 mb-8 rounded-lg">
          <p className="text-red-800 font-medium">{error}</p>
        </div>
      )}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-green-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 px-4">
          {blogs.length > 0 ? (
            blogs.map((blog, index) => (
              <div
                key={blog.id}
                className="transform transition-all duration-500 hover:z-10 hover:scale-[1.02]"
                style={{
                  transitionDelay: `${index * 75}ms`,
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <BlogCard
                  blog={blog}
                  onDelete={handleBlogDelete}
                  loading={loading}
                  isAdmin={isAdmin}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500 bg-white p-8 rounded-xl shadow-lg">
              <p className="text-gray-600 text-lg mb-6">
                No blogs available at the moment
              </p>
              {isAdmin && (
                <Link
                  to="/create-blog"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md"
                >
                  <FiPlusCircle className="mr-2" />
                  Be the first to create a blog
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BlogSection;

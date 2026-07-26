import { useState, useEffect } from "react";
import Footer from "../../components/Footer";
import BlogCard from "../../components/Blog/BlogCard";
import axios from "axios";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(window.BACKEND_URL + "/api/blogs");
        setBlogs(response.data.data.blogs);
        setLoading(false);
      } catch (err) {
        setError("Failed to load blogs. Please try again later.");
        setLoading(false);
        console.log(err);
      }
    };
    fetchBlogs();
  }, []);



  const handleBlogDelete = (blogId) => {
    setBlogs(blogs.filter((blog) => blog.id !== blogId));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <p className="text-lg text-red-600">{error}</p>
      </div>
    );
  }
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-block mb-6 px-4 py-2 bg-blue-100 rounded-full">
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                Latest Updates
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
              Explore Our <span className="text-blue-600">Blog</span> Collection
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Dive into our carefully curated articles about modern web
              development, design trends, and cutting-edge technologies
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 px-4">
            {blogs.map((blog, index) => (
              <div
                key={blog.id}
                className="transform transition-all duration-500 hover:z-10 hover:scale-[1.02]"
                style={{
                  transitionDelay: `${index * 75}ms`,
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  onDelete={handleBlogDelete}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BlogList;

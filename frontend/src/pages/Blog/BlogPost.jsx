import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Footer from "../../components/Footer";

const BlogPost = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch single blog post
        console.log("Fetching blog with ID:", id);
        const blogResponse = await axios.get(
          `${window.BACKEND_URL}/api/blogs/${id}`
        );
        console.log("Blog response:", blogResponse.data);
        const fetchedBlog = blogResponse.data.data.blog;
        if (!fetchedBlog.description) {
          console.warn("Blog description is missing:", fetchedBlog);
        }
        setBlog(fetchedBlog);

        // Fetch related blogs
        try {
          const blogsResponse = await axios.get(
            window.BACKEND_URL + "/api/blogs"
          );
          console.log("Blogs response:", blogsResponse.data);
          const filteredBlogs = blogsResponse.data.data.blogs
            .filter((b) => b.id !== id)
            .slice(0, 3);
          setRelatedBlogs(filteredBlogs);
        } catch (relatedErr) {
          console.error("Error fetching related blogs:", {
            message: relatedErr.message,
            response: relatedErr.response?.data,
            status: relatedErr.response?.status,
          });
          setRelatedBlogs([]);
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        console.error("Error fetching blog:", {
          message: err.message,
          response: err.response?.data,
          status: err.response?.status,
        });
        setError(err.response?.data?.message || "Blog post not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-12">
        <div className="text-center max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <div className="text-8xl font-bold text-blue-500 mb-4">404</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Post Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The article you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <article className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl mb-16">
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                src={blog.image}
                alt={blog.title}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.category || "Technology"}
                  </span>
                  <span className="text-white text-sm font-medium">
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                  {blog.title}
                </h1>
              </div>
            </div>
            <div className="p-6 sm:p-8 md:p-10 lg:p-12">
              <div className="flex items-center mb-8">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                    {blog.author
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-lg font-medium text-gray-900">
                    {blog.author}
                  </p>
                  <p className="text-sm text-gray-500">
                    {blog.authorProfession || "Senior Web Developer"}
                  </p>
                </div>
                <div className="ml-auto flex space-x-3">
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors duration-300">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm12 4a1 1 0 1 0-2 0 1 1 0 0 0 2 0zm-7 1a5 5 0 1 1-10 0 5 5 0 0 1 10 0zm10 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0z" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors duration-300">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="prose max-w-none text-gray-700 text-lg">
                {blog.description ? (
                  <p className="mb-6 leading-relaxed">{blog.description}</p>
                ) : (
                  <p className="text-gray-600 italic">
                    No description available for this blog post.
                  </p>
                )}
              </div>
              <div className="mt-10 flex flex-wrap gap-2">
                {blog.tags && blog.tags.length > 0 ? (
                  blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-gray-200 transition-colors duration-300"
                    >
                      #{tag}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-600 text-sm">No tags</span>
                )}
              </div>
              <div className="mt-12 pt-8 border-t border-gray-200">
                <Link
                  to="/blog"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  Back to Blog
                </Link>
              </div>
            </div>
          </article>
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-200">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBlogs.length > 0 ? (
                relatedBlogs.map((relatedBlog) => (
                  <div
                    key={relatedBlog.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
                  >
                    <Link
                      to={`/blog/${relatedBlog.id}`}
                      className="block h-full"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          src={relatedBlog.image}
                          alt={relatedBlog.title}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                      <div className="p-6">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded mb-2">
                          {relatedBlog.category || "Technology"}
                        </span>
                        <h3 className="font-semibold text-xl text-gray-900 mb-2 line-clamp-2">
                          {relatedBlog.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                          {relatedBlog.description}
                        </p>
                        <div className="flex items-center text-sm text-gray-500">
                          <span>
                            {new Date(relatedBlog.createdAt).toLocaleDateString(
                              "en-US",
                              { month: "short", day: "numeric" }
                            )}
                          </span>
                          <span className="mx-2">•</span>
                          <span>5 min read</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-center">
                  No related blogs available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BlogPost;

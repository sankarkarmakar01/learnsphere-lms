import React, { useEffect, useState } from "react";
import AllCourses from "../../pages/Course/AllCoursesPage";
import axios from "axios";
import Footer from "../Footer";

import BlogSection from "../Blog/BlogSection";
import QuizSection from "../Quiz/QuizSection";

const InstructorDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("activeTab") || "courses";
  });

  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(window.BACKEND_URL + "/api/courses");
        setCourses(response.data);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">
            Loading courses...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden p-6">
          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">
                  Error loading courses: {error}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="relative">
              <div
                className="absolute bottom-0 left-0 h-1 bg-blue-600 transition-all duration-300 ease-out"
                style={{
                  width: "33.33%",
                  transform: `translateX(${
                    activeTab === "courses"
                      ? "0"
                      : activeTab === "quiz"
                      ? "100%"
                      : "200%"
                  })`,
                }}
              />
              <nav className="relative flex border-b border-gray-200">
                <button
                  className={`flex-1 py-4 px-6 text-lg font-semibold text-center transition-colors duration-200 ${
                    activeTab === "courses"
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab("courses")}
                >
                  <span className="relative">
                    All Courses
                    {activeTab === "courses" && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
                    )}
                  </span>
                </button>
                <button
                  className={`flex-1 py-4 px-6 text-lg font-semibold text-center transition-colors duration-200 ${
                    activeTab === "quiz"
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab("quiz")}
                >
                  <span className="relative">
                    Quiz
                    {activeTab === "quiz" && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
                    )}
                  </span>
                </button>
                <button
                  className={`flex-1 py-4 px-6 text-lg font-semibold text-center transition-colors duration-200 ${
                    activeTab === "blogs"
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab("blogs")}
                >
                  <span className="relative">
                    Blogs
                    {activeTab === "blogs" && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
                    )}
                  </span>
                </button>
              </nav>
            </div>
          </div>
          <div className="mt-6">
            {activeTab === "courses" ? (
              <AllCourses courses={courses} />
            ) : activeTab === "quiz" ? (
              <QuizSection />
            ) : (
              <BlogSection />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default InstructorDashboard;

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import AllCourses from "../../components/Course/AllCourses";
import { AuthContext } from "../../context/AuthContext";
import Footer from "../../components/Footer";

const AllCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);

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
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border-l-8 border-red-600 text-red-800 p-6 rounded-2xl shadow-lg animate-slide-in-right">
          <p className="text-lg font-semibold">
            Error loading courses: {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <AllCourses courses={courses} />
      {user?.role === "student" ? <Footer /> : null}
    </>
  );
};

export default AllCoursesPage;

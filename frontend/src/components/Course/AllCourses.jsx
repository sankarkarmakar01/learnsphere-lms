import React, { useContext, useEffect, useState } from "react";
import { FiPlusCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import CourseCard from "./CourseCard";

const AllCourses = ({ courses = [] }) => {
  const { user, logout } = useContext(AuthContext);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          window.BACKEND_URL + "/api/dashboard",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        console.log(response.data);

        if (response.data.userId.role === "admin") {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("Error fetching protected data:", error);
        logout();
      }
    };
    if (user) fetchData();
  }, [user, logout]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 animate-fade-in">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          All Available Courses
        </h1>
        {isAdmin && (
          <Link
            to="/create-course"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <FiPlusCircle className="mr-2" />
            Create New Course
          </Link>
        )}
      </div>
      {courses.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center animate-fade-in-up">
          <p className="text-gray-600 text-lg mb-6">
            No courses available at the moment
          </p>
          <Link
            to="/create-course"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            <FiPlusCircle className="mr-2" />
            Be the first to create a course
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <CourseCard
              key={course.id || course._id}
              course={course}
              index={index}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllCourses;

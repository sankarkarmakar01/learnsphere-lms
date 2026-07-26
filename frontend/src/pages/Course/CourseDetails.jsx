import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FiUser,
  FiArrowLeft,
  FiBookOpen,
  FiAward,
  FiBarChart2,
  FiStar,
  FiHeart,
  FiShare2,
} from "react-icons/fi";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { IoIosTime } from "react-icons/io";
import { BsBookmarkCheck } from "react-icons/bs";
import Footer from "../../components/Footer";
import { MdOutlineDateRange } from "react-icons/md";
import "./CourseDetails.css";
import { AuthContext } from "../../context/AuthContext";

import DemoSyllabus from "../../assets/pdfs/Demo_Syllabus.pdf";

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          window.BACKEND_URL + "/api/dashboard",
          {
            headers: { Authorization: `Bearer ${user?.token}` },
          }
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching protected data:", error);
        logout();
      }
    };
    if (user) fetchData();
  }, [user, logout]);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(window.BACKEND_URL + "/api/courses");
        if (response.data[id]) {
          setCourse(response.data[id]);
        } else {
          setError("Course not found");
        }
      } catch (err) {
        setError(err.message);
        console.error("Error fetching course:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const createdDate = () => {
    try {
      if (!course?.createdAt) return "Unknown Date";
      const dateObj = new Date(course.createdAt);
      if (isNaN(dateObj.getTime())) return "Unknown Date";

      const day = String(dateObj.getUTCDate()).padStart(2, "0");
      const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      const month = monthNames[dateObj.getUTCMonth()];
      const year = dateObj.getUTCFullYear();
      return `${day} ${month}, ${year}`;
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Unknown Date";
    }
  };


const handleDownloadSyllabus = () => {
  // Create a temporary anchor element
  const link = document.createElement('a');
  link.href = DemoSyllabus;
  
  // Set the download attribute with a filename
  link.download = 'Demo_Syllabus.pdf';
  
  // Append to the document, trigger click, then remove
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};



  const isAdminOrInstructor =
    data?.userId?.role === "admin" || data?.userId?.role === "instructor";

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-indigo-600 mb-4"></div>
          <p className="text-indigo-600 font-semibold text-lg">
            Loading Course Details...
          </p>
          <div className="h-4 bg-indigo-100 rounded-full w-64"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <div className="bg-red-50 border-l-8 border-red-600 text-red-800 p-8 rounded-2xl shadow-lg transform transition-all hover:scale-[1.01] duration-300">
          <h3 className="text-2xl font-bold mb-3 flex items-center">
            <FiAward className="mr-2 text-red-600 animate-pulse" /> Error
            Loading Course
          </h3>
          <p className="mb-6 text-lg">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg hover:from-red-700 hover:to-red-600 transition-all duration-300 flex items-center transform hover:-translate-x-1"
          >
            <FiArrowLeft className="mr-2 transition-transform duration-300 group-hover:-translate-x-1" />{" "}
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <div className="bg-yellow-50 border-l-8 border-yellow-600 text-yellow-800 p-8 rounded-2xl shadow-lg transform transition-all hover:scale-[1.01] duration-300">
          <h3 className="text-2xl font-bold mb-3,flex items-center">
            <FiBookOpen className="mr-2 text-yellow-600 animate-pulse" /> Course
            Not Found
          </h3>
          <p className="mb-6 text-lg">
            The course you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white rounded-lg hover:from-yellow-700 hover:to-yellow-600 transition-all duration-300 flex items-center transform hover:-translate-x-1"
          >
            <FiArrowLeft className="mr-2 transition-transform duration-300 group-hover:-translate-x-1" />{" "}
            Browse Courses
          </button>
        </div>
      </div>
    );
  }

  const imageUrl = course.image.startsWith("http")
    ? course.image
    : `${window.BACKEND_URL}/uploads/${course.image}`;

  const videoUrl = course.video
    ? `${window.BACKEND_URL}/uploads/${course.video}`
    : null;

  return (
    <>
      <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center mb-8 text-indigo-600 hover:text-indigo-800 transition-all duration-300 group animate-fade-in"
          >
            <FiArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="border-b-2 border-transparent group-hover:border-indigo-600 font-semibold">
              Back to Courses
            </span>
          </button>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
            {/* Hero Section with Image */}
            <div className="w-full relative">
              <div className="w-full h-auto max-h-[70vh] overflow-hidden">
                <div
                  className={`relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] transition-all duration-500 ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={imageUrl}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/1600x900?text=Course+Image";
                    }}
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse"></div>
                  )}
                </div>
              </div>
              <div className="absolute top-4 right-4 flex space-x-3">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`p-3 rounded-full shadow-md transition-all duration-300 transform hover:scale-110 ${
                    isWishlisted
                      ? "bg-red-100 text-red-500 animate-heart-beat"
                      : "bg-white text-gray-600 hover:bg-red-100 hover:text-red-500"
                  }`}
                >
                  <FiHeart
                    className={isWishlisted ? "fill-current" : ""}
                    size={20}
                  />
                </button>
                <button className="p-3 bg-white text-gray-600 rounded-full shadow-md hover:bg-indigo-100 hover:text-indigo-600 transition-all duration-300 transform hover:scale-110">
                  <FiShare2 size={20} />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="p-4 sm:p-6 md:p-8 lg:p-10">
              {/* Course Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                <span className="inline-block px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full self-start transform transition-all hover:scale-105 duration-300 shadow-md">
                  {course.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="flex items-center text-gray-700 bg-gray-100 px-4 py-2 rounded-full text-sm transform transition-all hover:scale-105 duration-300">
                    <MdOutlineDateRange className="mr-2 text-indigo-500" />{" "}
                    {createdDate()}
                  </span>
                  <span className="flex items-center text-yellow-600 bg-yellow-100 px-4 py-2 rounded-full text-sm transform transition-all hover:scale-105 duration-300">
                    <FiStar className="mr-2" /> {course.rating || "No Rating"}
                  </span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6 leading-tight animate-fade-in-up">
                {course.title}
              </h1>

              <div className="flex flex-wrap items-center mb-8 gap-4">
                <div className="flex items-center text-gray-700 bg-gray-100 px-5 py-3 rounded-lg transform transition-all hover:scale-105 duration-300">
                  <FiUser className="text-indigo-500 mr-2" />
                  <span className="font-medium">{course.createdBy}</span>
                </div>
                <div className="flex items-center text-xl sm:text-2xl font-bold text-indigo-600 bg-indigo-50 px-5 py-3 rounded-lg transform transition-all hover:scale-105 duration-300">
                  <FaIndianRupeeSign className="mr-1" /> {course.price}
                </div>
              </div>

              {/* Video + Description Section */}
              <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 mb-10">
                {/* Description */}
                <div className="lg:w-1/2 w-full animate-fade-in-left">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                    <FiBookOpen className="mr-2 text-indigo-500" /> Description
                  </h2>
                  <p className="text-gray-700 whitespace-pre-line leading-relaxed transition-all duration-500 hover:text-gray-900 text-sm sm:text-base">
                    {course.description}
                  </p>
                </div>

                {/* Video */}
                <div className="lg:w-1/2 w-full animate-fade-in-right">
                  <div className="bg-white rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-lg">
                    <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 flex items-center p-4">
                      <FiBookOpen className="mr-2 text-indigo-500" /> Course
                      Preview
                    </h2>
                    {videoUrl ? (
                      <div className="aspect-w-16 aspect-h-9 w-full rounded-lg overflow-hidden transform transition-all duration-500 hover:scale-[1.02]">
                        <video
                          controls
                          muted
                          controlsList="nodownload"
                          className="w-full h-auto rounded-lg"
                          poster={imageUrl}
                        >
                          <source src={videoUrl} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    ) : (
                      <div className="aspect-w-16 aspect-h-9 w-full bg-gray-100 rounded-lg flex items-center justify-center transform transition-all duration-300 hover:bg-gray-200">
                        <p className="text-gray-500 text-center p-4 text-sm sm:text-base">
                          No preview video available for this course
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Course Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                <div className="bg-indigo-50 p-4 sm:p-5 rounded-xl flex items-center transform transition-all duration-300 hover:scale-105 hover:shadow-md">
                  <IoIosTime className="text-indigo-500 text-2xl sm:text-3xl mr-3 sm:mr-4 animate-pulse" />
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500">Duration</p>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">
                      {course.duration} weeks
                    </p>
                  </div>
                </div>
                <div className="bg-purple-50 p-4 sm:p-5 rounded-xl flex items-center transform transition-all duration-300 hover:scale-105 hover:shadow-md">
                  <BsBookmarkCheck className="text-purple-500 text-2xl sm:text-3xl mr-3 sm:mr-4 animate-pulse" />
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500">Lessons</p>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">
                      {course.lessons || "Not Set"}
                    </p>
                  </div>
                </div>
                <div className="bg-yellow-50 p-4 sm:p-5 rounded-xl flex items-center transform transition-all duration-300 hover:scale-105 hover:shadow-md">
                  <FiBarChart2 className="text-yellow-500 text-2xl sm:text-3xl mr-3 sm:mr-4 animate-pulse" />
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500">Level</p>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">
                      {course.level || "Not Set"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {!isAdminOrInstructor && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() =>
                      navigate("/checkout", {
                        state: {
                          courseId: course._id,
                          title: course.title,
                          price: course.price,
                          image: imageUrl,
                          video: videoUrl,
                          createdBy: course.createdBy,
                          description: course.description,
                        },
                      })
                    }
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 flex-1 text-base sm:text-lg font-semibold transform hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                  >
                    Enroll Now
                  </button>

                  <button onClick={handleDownloadSyllabus} className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all duration-300 flex-1 text-base sm:text-lg font-semibold transform hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                    Get Syllabus
                  </button>
                </div>
              )}
            </div>

            {/* Instructor Section */}
            <div className="p-4 sm:p-6 md:p-8 lg:p-10 border-t-2 border-indigo-200 bg-gradient-to-br from-gray-50 to-indigo-50 rounded-b-3xl shadow-inner transform transition-all duration-500 hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6 sm:mb-8 flex items-center animate-fade-in tracking-tight">
                <FiUser
                  className="mr-3 text-indigo-500 transform hover:scale-110 transition-transform duration-300"
                  size={32}
                />
                About the Instructor
              </h2>
              <div className="flex flex-col md:flex-row items-start gap-6 sm:gap-8 lg:gap-10 animate-fade-in-up bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex-shrink-0 relative">
                  <div className="h-20 w-20 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36 rounded-full bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-indigo-600 shadow-xl transform transition-all duration-500 hover:scale-110 hover:shadow-2xl ring-4 ring-indigo-100 ring-opacity-50">
                    {course?.createdBy?.charAt(0) || "I"}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white text-xs sm:text-sm font-semibold px-2 py-1 rounded-full shadow-md">
                    Expert
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-3 tracking-wide">
                    {course?.createdBy || "Unknown Instructor"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg transition-all duration-300 hover:text-gray-800 bg-gray-50 p-4 rounded-lg shadow-inner">
                    {course.instructor?.bio || "LearnSphere"}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-full hover:bg-indigo-100 transition-colors duration-300">
                      {course.instructor?.expertise || "Certified Instructor"}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-purple-600 bg-purple-50 rounded-full hover:bg-purple-100 transition-colors duration-300">
                      {course.instructor?.experience || "10+ Years Experience"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default CourseDetails;

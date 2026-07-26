import React, { useContext, useEffect, useState } from "react";
import { FiTrash2, FiBook, FiUser, FiPlusCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import axios from "axios";
import { QuizContext } from "../../context/QuizHolder";
import { AuthContext } from "../../context/AuthContext";

const QuizSection = () => {
  const { quizzes, setQuizzes } = useContext(QuizContext);
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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
        setData(response.data);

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
  }, [user, logout, quizzes]);

  const handleDelete = async (quizId) => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await axios.delete(`${window.BACKEND_URL}/api/quizzes/${quizId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setQuizzes(quizzes.filter((quiz) => quiz._id !== quizId));
      setSuccess("Quiz deleted successfully!");
    } catch (error) {
      console.error("Error deleting quiz:", error);
      setError(error.response?.data?.message || "Failed to delete quiz");
    } finally {
      setLoading(false);
    }
  };

  return data?.userId?.role === "instructor" ||
    data?.userId?.role === "admin" ? (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h2 className="text-4xl font-extrabold text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 text-center">
          All Quizzes
        </h2>
        {isAdmin && (
          <Link
            to="/quizze"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <FiPlusCircle className="mr-2" />
            Create New Quiz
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {quizzes && quizzes.length > 0 ? (
          quizzes.map((quiz) => (
            <div
              key={quiz._id}
              className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-8 border border-gray-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 bg-gradient-to-br from-blue-50 to-purple-50"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500" />
              <div className="flex items-center mb-4">
                <FiBook className="text-blue-600 text-2xl mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">
                  {quiz.question}
                </h3>
              </div>
              <div className="space-y-3 mb-6">
                {["a", "b", "c", "d"].map((option) => (
                  <p
                    key={option}
                    className={`text-gray-700 p-2 rounded-lg ${
                      quiz.correctAnswer === option
                        ? "bg-green-100 text-green-800 font-medium"
                        : "bg-gray-100"
                    }`}
                  >
                    <span className="font-medium uppercase">{option}:</span>{" "}
                    {quiz.options[option]}
                  </p>
                ))}
              </div>
              <div className="flex items-center mb-4">
                <FiUser className="text-gray-500 text-xl mr-2" />
                <p className="text-gray-600 text-sm italic">
                  Created by: {quiz.instructor}
                </p>
              </div>
              {data?.userId?.role === "admin" && (
                <button
                  onClick={() => {
                    handleDelete(quiz._id);
                    window.location.reload();
                  }}
                  disabled={loading}
                  className={`flex items-center justify-center w-full py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500 transition-all duration-300 ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  <FiTrash2 className="mr-2 h-5 w-5" />
                  {loading ? "Deleting..." : "Delete Quiz"}
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 bg-white p-8 rounded-xl shadow-lg">
            <p className="text-gray-600 text-lg mb-6">
              No quizzes available at the moment
            </p>
            {(data?.userId?.role === "admin" ||
              data?.userId?.role === "instructor") && (
              <Link
                to="/create-quiz"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                <FiPlusCircle className="mr-2" />
                Be the first to create a quiz
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  ) : (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">
        Quiz Section
      </h2>
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8 md:p-10">
        <div className="animate-pulse flex flex-col space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-6 bg-gray-200 rounded w-full"></div>
          <div className="h-6 bg-gray-200 rounded w-5/6"></div>
          <div className="h-14 bg-blue-100 rounded-lg mt-6"></div>
        </div>
      </div>
    </div>
  );
};

export default QuizSection;

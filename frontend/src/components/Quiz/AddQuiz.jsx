import React, { useState } from "react";
import axios from "axios";
import {
  FaPlus,
  FaCheck,
  FaExclamationTriangle,
  FaSpinner,
  FaChalkboardTeacher,
  FaQuestion,
  FaListAlt,
  FaArrowRight,
} from "react-icons/fa";
import { RiRadioButtonFill } from "react-icons/ri";
import Footer from "../Footer";

const AddQuiz = () => {
  const [quizData, setQuizData] = useState({
    question: "",
    a: "",
    b: "",
    c: "",
    d: "",
    correctAnswer: "",
    instructor: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuizData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await axios.post(window.BACKEND_URL + "/api/quizzes", quizData);
      setSuccessMessage("Quiz added successfully!");
      setQuizData({
        question: "",
        a: "",
        b: "",
        c: "",
        d: "",
        correctAnswer: "",
        instructor: "",
      });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to add quiz");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 px-4 py-12 flex items-center justify-center animate-fade-in">
        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-6 sm:p-10 transform transition-all duration-500 hover:shadow-3xl hover:-translate-y-1">
          {/* Header with enhanced animation */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white text-center p-5 rounded-2xl mb-8 shadow-lg animate-slide-in-down">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
              <FaPlus className="text-yellow-300 animate-bounce" />
              <span className="animate-pulse">Create New Quiz</span>
              <FaListAlt className="text-blue-200 animate-bounce" />
            </h2>
          </div>

          {/* Animated alerts */}
          {successMessage && (
            <div className="mb-6 p-4 bg-emerald-100 border-l-4 border-emerald-500 text-emerald-700 rounded-lg flex items-center animate-fade-in-up">
              <FaCheck className="mr-3 text-emerald-500 text-xl animate-bounce" />
              <span className="font-medium">{successMessage}</span>
            </div>
          )}
          {errorMessage && (
            <div className="mb-6 p-4 bg-rose-100 border-l-4 border-rose-500 text-rose-700 rounded-lg flex items-center animate-shake">
              <FaExclamationTriangle className="mr-3 text-rose-500 text-xl animate-pulse" />
              <span className="font-medium">{errorMessage}</span>
            </div>
          )}

          {/* Form with animated sections */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Instructor Field with hover animation */}
            <div className="animate-fade-in-up animate-delay-100">
              <label
                htmlFor="instructor"
                className="block text-sm font-semibold text-purple-700 mb-1 transition-all duration-300 hover:text-purple-900"
              >
                <div className="flex items-center gap-2">
                  <FaChalkboardTeacher className="text-purple-500 animate-pulse" />
                  <span>Instructor Name</span>
                </div>
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-purple-400 group-hover:text-purple-600 transition-colors duration-300">
                  <FaChalkboardTeacher />
                </div>
                <input
                  type="text"
                  name="instructor"
                  value={quizData.instructor}
                  onChange={handleChange}
                  required
                  placeholder="Dr. Smith"
                  className="pl-10 w-full py-3 border border-purple-200 rounded-xl bg-purple-50 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 group-hover:border-purple-400 group-hover:shadow-md"
                />
              </div>
            </div>

            {/* Question Field with hover animation */}
            <div className="animate-fade-in-up animate-delay-200">
              <label
                htmlFor="question"
                className="block text-sm font-semibold text-blue-700 mb-1 transition-all duration-300 hover:text-blue-900"
              >
                <div className="flex items-center gap-2">
                  <FaQuestion className="text-blue-500 animate-pulse" />
                  <span>Question</span>
                </div>
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-blue-400 group-hover:text-blue-600 transition-colors duration-300">
                  <FaQuestion />
                </div>
                <input
                  type="text"
                  name="question"
                  value={quizData.question}
                  onChange={handleChange}
                  required
                  placeholder="What is the capital of France?"
                  className="pl-10 w-full py-3 border border-blue-200 rounded-xl bg-blue-50 placeholder-blue-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-md"
                />
              </div>
            </div>

            {/* Options Grid with staggered animations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["a", "b", "c", "d"].map((option, index) => (
                <div
                  key={option}
                  className={`animate-fade-in-up animate-delay-${
                    300 + index * 100
                  }`}
                >
                  <label
                    htmlFor={option}
                    className="block text-sm font-semibold text-cyan-700 mb-1 transition-all duration-300 hover:text-cyan-900"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-500 font-bold">
                        {option.toUpperCase()}
                      </span>
                      <span>Option</span>
                    </div>
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      id={option}
                      name={option}
                      value={quizData[option]}
                      onChange={handleChange}
                      required
                      placeholder={`Option ${option.toUpperCase()}`}
                      className="w-full px-4 py-3 border border-cyan-200 rounded-xl bg-cyan-50 placeholder-cyan-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-md"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-cyan-400 group-hover:text-cyan-600 transition-colors duration-300">
                      {String.fromCharCode(65 + option.charCodeAt(0) - 97)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Correct Answer with interactive animation */}
            <div className="animate-fade-in-up animate-delay-700">
              <label className="block text-sm font-semibold text-indigo-700 mb-2 transition-all duration-300 hover:text-indigo-900">
                <div className="flex items-center gap-2">
                  <RiRadioButtonFill className="text-indigo-500 animate-pulse" />
                  <span>Select Correct Answer</span>
                </div>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["a", "b", "c", "d"].map((option) => (
                  <label
                    key={option}
                    className={`flex items-center border-2 p-3 rounded-xl transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                      quizData.correctAnswer === option
                        ? "bg-indigo-100 border-indigo-500 shadow-md"
                        : "bg-white border-gray-200 hover:border-indigo-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="correctAnswer"
                      value={option}
                      checked={quizData.correctAnswer === option}
                      onChange={handleChange}
                      className="sr-only"
                      required
                    />
                    <div
                      className={`w-5 h-5 flex items-center justify-center rounded-full mr-3 border-2 transition-all duration-300 ${
                        quizData.correctAnswer === option
                          ? "bg-indigo-500 border-indigo-500 animate-pulse"
                          : "border-gray-400 hover:border-indigo-400"
                      }`}
                    >
                      {quizData.correctAnswer === option && (
                        <RiRadioButtonFill className="text-white text-sm" />
                      )}
                    </div>
                    <span className="text-gray-800 font-medium transition-colors duration-300 hover:text-indigo-600">
                      Option {option.toUpperCase()}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Enhanced Submit Button */}
            <div className="animate-fade-in-up animate-delay-800">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center gap-3 py-4 px-6 text-white font-bold rounded-xl transition-all duration-500 shadow-lg ${
                  isSubmitting
                    ? "bg-gradient-to-r from-blue-400 to-blue-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 hover:shadow-xl hover:-translate-y-1 transform hover:scale-101"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-xl" />
                    <span>Creating Quiz...</span>
                  </>
                ) : (
                  <>
                    <FaPlus className="text-xl transition-transform duration-500 group-hover:rotate-90" />
                    <span>Create Quiz</span>
                    <FaArrowRight className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddQuiz;

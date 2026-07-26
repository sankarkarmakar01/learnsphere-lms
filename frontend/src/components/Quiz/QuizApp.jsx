import React, { useContext, useState, useEffect } from "react";
import { QuizContext } from "../../context/QuizHolder";
import {
  FaCheck,
  FaArrowRight,
  FaRedo,
  FaUserGraduate,
  FaTrophy,
} from "react-icons/fa";

function QuizApp() {
  const {
    quizzes,
    currentQuiz,
    correct,
    selectedOption,
    showResult,
    handleOptionSelect,
    handleSubmit,
    resetQuiz,
  } = useContext(QuizContext);

  const [studentName, setStudentName] = useState("");
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (studentName.trim()) setNameSubmitted(true);
  };

  if (quizzes.length === 0)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-200 via-purple-100 to-blue-100">
        <div
          className={`animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500 transition-opacity duration-500 ${
            isMounted ? "opacity-100" : "opacity-0"
          }`}
        ></div>
      </div>
    );

  if (!nameSubmitted)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-100 to-blue-100 px-4 py-8">
        <div
          className={`w-full max-w-md bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl transition-all duration-500 ${
            isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-6">
            <div className="inline-block p-4 bg-blue-100 rounded-full mb-4 animate-pulse">
              <FaUserGraduate className="text-blue-600 text-4xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Welcome to the Quiz!
            </h2>
            <p className="text-gray-600">
              Enter your name to begin your challenge
            </p>
          </div>
          <form onSubmit={handleNameSubmit} className="space-y-6">
            <div className="relative group">
              <div className="absolute left-0 top-0 h-full w-12 flex items-center justify-center text-blue-500">
                <FaUserGraduate className="text-xl transition-transform group-hover:scale-110" />
              </div>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full py-3 pl-12 pr-4 rounded-xl border-2 border-blue-100 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 focus:outline-none placeholder-blue-300 transition-all duration-300 group-hover:border-blue-300"
                placeholder="Your Name"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:translate-y-0 flex items-center justify-center"
            >
              Start Quiz{" "}
              <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    );

  if (showResult)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-100 to-blue-100 px-4 py-8">
        <div
          className={`w-full max-w-2xl bg-white/90 backdrop-blur-lg p-6 sm:p-8 rounded-3xl shadow-xl transition-all duration-500 ${
            isMounted ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-full mb-4 animate-bounce">
              <FaTrophy className="text-yellow-600 text-4xl sm:text-5xl" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">
              Quiz Completed!
            </h2>
            <p className="text-gray-600">
              Congratulations,{" "}
              <span className="font-semibold text-blue-600">{studentName}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-2xl border border-green-100 shadow-inner">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-gray-700">
                  Correct Answers
                </span>
                <span className="text-2xl font-bold text-green-600">
                  {correct}
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-1000 ease-out"
                  style={{ width: `${(correct / quizzes.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100 shadow-inner">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-gray-700">
                  Total Questions
                </span>
                <span className="text-2xl font-bold text-blue-600">
                  {quizzes.length}
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-indigo-500"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          </div>

          <div className="text-center py-4 mb-6">
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full">
              <span className="text-gray-700">Your Score: </span>
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {Math.round((correct / quizzes.length) * 100)}%
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={resetQuiz}
              className="flex-1 py-3 px-6 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-xl shadow-md hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:translate-y-0 flex items-center justify-center"
            >
              Try Again <FaRedo className="ml-2" />
            </button>
            <button
              onClick={() => (window.location.href = "/")}
              className="flex-1 py-3 px-6 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold rounded-xl shadow-md hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:translate-y-0 flex items-center justify-center"
            >
              Exit Quiz <FaArrowRight className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-100 to-blue-100 px-4 py-8">
      <div
        className={`w-full max-w-4xl mx-4 bg-white/90 backdrop-blur-lg p-6 sm:p-8 rounded-3xl shadow-xl transition-all duration-300 ${
          isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentQuiz + 1) / quizzes.length) * 100}%` }}
          ></div>
        </div>

        {/* Quiz Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Question {currentQuiz + 1}{" "}
              <span className="text-gray-500 font-normal">
                of {quizzes.length}
              </span>
            </h2>
            {quizzes[currentQuiz]?.instructor && (
              <p className="text-sm text-gray-500 mt-1">
                Instructor:{" "}
                <span className="font-medium text-blue-600">
                  {quizzes[currentQuiz].instructor}
                </span>
              </p>
            )}
          </div>
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            Score: {correct}/{quizzes.length}
          </div>
        </div>

        {/* Question Card */}
        <div className="p-5 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 mb-8 transition-all duration-300 hover:shadow-md">
          <h3 className="text-lg sm:text-xl font-medium text-gray-800 leading-relaxed">
            {quizzes[currentQuiz].question}
          </h3>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {Object.entries(quizzes[currentQuiz].options).map(([key, value]) => (
            <div key={key} className="group">
              <label
                className={`block p-4 sm:p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  selectedOption === key
                    ? "border-blue-500 bg-blue-50 shadow-inner scale-[0.98]"
                    : "border-gray-200 hover:border-blue-300 hover:bg-blue-50 group-hover:shadow-md"
                }`}
              >
                <input
                  type="radio"
                  name="quizOption"
                  checked={selectedOption === key}
                  onChange={() => handleOptionSelect(key)}
                  className="hidden"
                />
                <div className="flex items-start">
                  <div
                    className={`flex-shrink-0 mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-all ${
                      selectedOption === key
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-400 group-hover:border-blue-400"
                    }`}
                  >
                    {selectedOption === key && (
                      <div className="w-2 h-2 rounded-full bg-white animate-pop-in" />
                    )}
                  </div>
                  <span className="text-gray-800">{value}</span>
                </div>
              </label>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!selectedOption}
          className={`w-full py-3 px-6 text-white font-bold rounded-xl shadow-md transition-all duration-300 ${
            !selectedOption
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transform hover:-translate-y-1 hover:shadow-lg active:translate-y-0"
          } flex items-center justify-center`}
        >
          {currentQuiz < quizzes.length - 1 ? (
            <>
              Next Question{" "}
              <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
            </>
          ) : (
            <>
              Finish Quiz <FaCheck className="ml-2" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default QuizApp;

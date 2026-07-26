import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const parallaxStyle = {
    transform: `translate(${mousePosition.x * 0.02}px, ${
      mousePosition.y * 0.02
    }px)`,
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#2F327D] to-[#1a1d4b] text-white px-4 sm:px-6 py-12 md:py-24 relative overflow-hidden flex items-center">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {/* Gradient circles */}
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-[#00CBB8]/20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-[#FF6B6B]/20 blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full bg-white/5 blur-3xl animate-pulse-slow delay-500"></div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/30"
            style={{
              width: `${Math.random() * 8 + 3}px`,
              height: `${Math.random() * 8 + 3}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-particle ${
                Math.random() * 15 + 10
              }s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-6 lg:space-y-8">
          <div className="relative inline-block">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] animate-text-glow">
                Transform
              </span>{" "}
              your learning experience
            </h1>
          </div>

          <p className="text-white/80 text-lg md:text-xl max-w-lg backdrop-blur-sm bg-white/10 p-4 rounded-xl border border-white/10 animate-fadeIn delay-100">
            Our interactive platform makes learning engaging, effective, and
            accessible from anywhere in the world.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 animate-fadeIn delay-200">
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10 flex items-center gap-2 hover:bg-white/20 transition-all duration-300">
              <div className="w-3 h-3 rounded-full bg-[#00CBB8] animate-pulse"></div>
              <div>
                <p className="font-bold text-xl">250K+</p>
                <p className="text-sm text-white/70">Active Students</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10 flex items-center gap-2 hover:bg-white/20 transition-all duration-300">
              <div className="w-3 h-3 rounded-full bg-[#FF6B6B] animate-pulse"></div>
              <div>
                <p className="font-bold text-xl">10K+</p>
                <p className="text-sm text-white/70">Courses</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10 flex items-center gap-2 hover:bg-white/20 transition-all duration-300">
              <div className="w-3 h-3 rounded-full bg-[#FFD166] animate-pulse"></div>
              <div>
                <p className="font-bold text-xl">98%</p>
                <p className="text-sm text-white/70">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 animate-fadeIn delay-300">
            <button className="relative bg-[#00CBB8] hover:bg-[#00b8a6] text-[#2F327D] font-semibold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl group overflow-hidden">
              <Link to="/courses">
                <span className="relative z-10 flex items-center gap-2">
                  Start Learning Free
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </Link>
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>

            <button className="flex items-center gap-3 text-white font-medium group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#00CBB8] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping-slow"></div>
                <span className="relative bg-white/20 p-3 rounded-full group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
                    />
                  </svg>
                </span>
              </div>
              <span className="text-lg relative">
                <a href="https://www.youtube.com/@codebysankar01" target="_blank">Watch Demo</a>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </span>
            </button>
          </div>
        </div>

        {/* Right Content - Image with floating cards */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            {/* Main image with parallax effect */}
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 transform transition-transform duration-700 hover:scale-[1.02] group"
              style={parallaxStyle}
            >
              <img
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80"
                alt="Students learning online"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image overlay - moved to top and made smaller to avoid overlapping */}
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#2F327D]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 max-w-[80%]">
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Interactive Online Classes
                  </h3>
                  <p className="text-white/80 text-sm sm:text-base">
                    Join live sessions with expert instructors
                  </p>
                </div>
              </div>
            </div>

            {/* Floating card 1 - Instructor - adjusted position for mobile */}
            <div className="absolute -bottom-4 sm:-bottom-6 -left-2 sm:-left-6 bg-white text-gray-800 p-3 sm:p-4 rounded-xl shadow-2xl w-64 sm:w-72 flex items-center gap-3 sm:gap-4 animate-float hover:-translate-y-2 transition-transform duration-300 z-20">
              <div className="relative flex-shrink-0">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Instructor"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#00CBB8]"
                />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full border-2 border-white"></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-semibold truncate">
                  UX Design Masterclass
                </p>
                <p className="text-xs text-gray-500">Starting in 30 mins</p>
              </div>
              <button className="bg-[#00CBB8] hover:bg-[#00b8a6] text-white text-xs font-semibold px-2 py-1 sm:px-3 sm:py-1 rounded-full transition-all duration-300 transform hover:scale-105 flex-shrink-0">
                Join
              </button>
            </div>

            {/* Floating card 2 - Achievement - adjusted position for mobile */}
            <div className="absolute -top-6 sm:-top-8 -right-4 sm:-right-8 bg-white text-gray-800 p-3 sm:p-4 rounded-xl shadow-2xl w-56 sm:w-64 animate-float-delay hover:-translate-y-2 transition-transform duration-300 z-20">
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-[#00CBB8]/10 to-[#00CBB8]/30 p-1 sm:p-2 rounded-lg flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 sm:h-6 sm:w-6 text-[#00CBB8]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    Certificate Earned
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    Advanced JavaScript
                  </p>
                </div>
              </div>
            </div>

            {/* Floating card 3 - Course categories tabs - adjusted position for mobile */}
            <div className="absolute -bottom-24 sm:-bottom-20 -right-10 sm:-right-20 bg-white text-gray-800 p-3 sm:p-4 rounded-xl shadow-2xl w-56 sm:w-64 animate-float-delay-2 hover:-translate-y-2 transition-transform duration-300 z-20">
              <div className="flex justify-between border-b border-gray-200 pb-2 mb-2">
                <h3 className="text-xs sm:text-sm font-semibold">
                  Popular Courses
                </h3>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTab(i)}
                      className={`w-2 h-2 rounded-full ${
                        activeTab === i ? "bg-[#00CBB8]" : "bg-gray-300"
                      }`}
                    ></button>
                  ))}
                </div>
              </div>
              <div className="relative h-16 sm:h-20 overflow-hidden">
                <div
                  className={`transition-all duration-500 ${
                    activeTab === 0 ? "opacity-100" : "opacity-0 absolute top-0"
                  }`}
                >
                  <p className="text-xs sm:text-sm font-medium truncate">
                    Web Development
                  </p>
                  <p className="text-xs text-gray-500">12 courses available</p>
                </div>
                <div
                  className={`transition-all duration-500 ${
                    activeTab === 1 ? "opacity-100" : "opacity-0 absolute top-0"
                  }`}
                >
                  <p className="text-xs sm:text-sm font-medium truncate">
                    Data Science
                  </p>
                  <p className="text-xs text-gray-500">8 courses available</p>
                </div>
                <div
                  className={`transition-all duration-500 ${
                    activeTab === 2 ? "opacity-100" : "opacity-0 absolute top-0"
                  }`}
                >
                  <p className="text-xs sm:text-sm font-medium truncate">
                    Digital Marketing
                  </p>
                  <p className="text-xs text-gray-500">5 courses available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

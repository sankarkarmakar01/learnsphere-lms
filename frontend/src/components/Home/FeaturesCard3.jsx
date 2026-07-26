import React from "react";
import { FiBarChart2, FiClock, FiAward } from "react-icons/fi";

const FeaturesCard3 = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-12 md:py-16 lg:py-20 relative">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 md:gap-12 lg:gap-16">
          {/* Image First */}
          <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl group order-1 h-full min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">
            <img
              src="https://i.pinimg.com/736x/8b/cd/63/8bcd634306224cfddfbd6aff6ee22489.jpg"
              alt="Assessment tools for education"
              className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:via-[#00CBB8]/10 group-hover:to-[#2F327D]/20 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#2F327D]/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-sm md:text-base font-medium">
                Real-time analytics dashboard
              </p>
            </div>
          </div>

          {/* Content Second */}
          <div className="space-y-6 md:space-y-8 order-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F327D] leading-tight">
              Assessments,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2]">
                Quizzes,
              </span>{" "}
              Tests
            </h2>

            <div className="space-y-5 md:space-y-6">
              <p className="text-[#696984] text-base md:text-lg leading-relaxed">
                Easily create, distribute, and grade assessments with our
                comprehensive suite of tools designed specifically for modern
                classrooms and remote learning.
              </p>

              {/* Feature 1 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-blue-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiBarChart2 className="text-xl text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Real-time Analytics
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Track student progress instantly
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-green-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiClock className="text-xl text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Timed Tests
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Set time limits for assessments
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-purple-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiAward className="text-xl text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Auto-grading
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Instant results for multiple choice
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesCard3;

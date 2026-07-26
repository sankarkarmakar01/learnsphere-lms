import React from "react";
import { FiUsers, FiCalendar, FiBook, FiAward } from "react-icons/fi";

const FeaturesCard4 = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-12 md:py-16 lg:py-20 relative">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 md:gap-12 lg:gap-16">
          {/* Content */}
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00CBB8] leading-tight">
              Class Management
              <span className="text-[#2F327D] block mt-3 md:mt-5">
                Tools for Educators
              </span>
            </h2>

            <div className="space-y-5 md:space-y-6">
              <p className="text-[#696984] text-base md:text-lg leading-relaxed">
                Class provides tools to help run and manage the class such as
                Class Roster, Attendance, and more. With the Gradebook, teachers
                can review and grade tests and quizzes in real-time.
              </p>

              {/* Feature 1 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-blue-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiUsers className="text-xl text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Class Roster
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Manage all student profiles in one place
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-green-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiCalendar className="text-xl text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Attendance
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Track and record student attendance
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-purple-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiBook className="text-xl text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Gradebook
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Review and grade assignments
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-orange-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiAward className="text-xl text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Progress Tracking
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Monitor student performance trends
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image with hover effect */}
          <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl group order-1 lg:order-2 h-full min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">
            <img
              src="https://i.pinimg.com/736x/a3/c3/88/a3c388bc39b40d4018587fa7cdece07b.jpg"
              alt="Classroom management tools dashboard"
              className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:via-[#00CBB8]/10 group-hover:to-[#2F327D]/20 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#2F327D]/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-sm md:text-base font-medium">
                Educator dashboard with real-time analytics
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesCard4;

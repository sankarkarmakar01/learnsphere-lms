import React from "react";
import { FiMessageSquare, FiVideo, FiLock, FiUser } from "react-icons/fi";

const FeaturesCard5 = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-12 md:py-16 lg:py-20 relative">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 md:gap-12 lg:gap-16">
          {/* Content now comes first in DOM but visually on right */}
          <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F327D] leading-tight">
              One-on-One
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] block mt-3 md:mt-5">
                Discussions
              </span>
            </h2>

            <div className="space-y-5 md:space-y-6">
              <p className="text-[#696984] text-base md:text-lg leading-relaxed">
                Teachers and teacher assistants can talk with students privately
                without leaving the Zoom environment. Our secure communication
                tools ensure focused, distraction-free learning sessions.
              </p>

              {/* Feature 1 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-blue-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiMessageSquare className="text-xl text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Text Chat
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Private messaging with students
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-green-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiVideo className="text-xl text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Video Calls
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Face-to-face virtual meetings
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-purple-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiLock className="text-xl text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    Secure
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Encrypted communication
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-orange-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <FiUser className="text-xl text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F327D] text-base md:text-lg mb-1 group-hover:text-[#00CBB8] transition-colors duration-300">
                    TA Access
                  </h3>
                  <p className="text-[#696984] text-sm md:text-base group-hover:text-[#2F327D] transition-colors duration-300">
                    Teacher assistant permissions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image now comes second in DOM but visually on left */}
          <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl group order-2 lg:order-1 h-full min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">
            <img
              src="https://i.pinimg.com/736x/01/49/bf/0149bf3f43afa7d258ec377eb1cc72c1.jpg"
              alt="One-on-one virtual classroom discussion"
              className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:via-[#00CBB8]/10 group-hover:to-[#2F327D]/20 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#2F327D]/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-sm md:text-base font-medium">
                Private teacher-student communication interface
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesCard5;

import React from "react";
import { IoGrid } from "react-icons/io5";
import { TbLayersIntersect } from "react-icons/tb";
import { MdGroups } from "react-icons/md";

const FeaturesCard1 = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-12 md:py-16 lg:py-20 relative">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 md:gap-12 lg:gap-16">
          {/* Image with hover effect */}
          <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl group h-full min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">
            <img
              src="https://i.pinimg.com/736x/74/ee/df/74eedff9d098eeda75717142fc9958f7.jpg"
              alt="Classroom interface"
              className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:via-[#00CBB8]/10 group-hover:to-[#2F327D]/20 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#2F327D]/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-sm md:text-base font-medium">
                Classroom interface with podium view
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 md:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F327D] leading-tight">
              A{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2]">
                user interface
              </span>{" "}
              designed
              <br className="hidden sm:block" /> for the classroom
            </h2>

            <div className="space-y-5 md:space-y-6">
              {/* Feature 1 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-orange-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <IoGrid className="text-xl text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <p className="text-[#696984] text-base md:text-lg leading-relaxed group-hover:text-[#2F327D] transition-colors duration-300">
                  Teachers don't get lost in the grid view and have a dedicated
                  Podium space.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-emerald-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <TbLayersIntersect className="text-xl text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <p className="text-[#696984] text-base md:text-lg leading-relaxed group-hover:text-[#2F327D] transition-colors duration-300">
                  TA's and presenters can be moved to the front of the class.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 bg-white p-1 rounded-full group-hover:bg-blue-50 transition-colors duration-300 shadow-sm">
                  <div className="rounded-full p-3 shadow-md bg-white group-hover:shadow-lg transition-all duration-300">
                    <MdGroups className="text-xl text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <p className="text-[#696984] text-base md:text-lg leading-relaxed group-hover:text-[#2F327D] transition-colors duration-300">
                  Teachers can easily see all students and class data at one
                  time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesCard1;

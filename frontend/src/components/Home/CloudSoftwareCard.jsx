import React from "react";
import { IoMdDocument } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";
import { MdGroups } from "react-icons/md";

const CloudSoftwareCard = ({ title, description, icon, iconColor }) => {
  return (
    <div className="w-full bg-white rounded-xl p-6 sm:p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-lg border border-white hover:border-[#00CBB8]/20 relative overflow-hidden h-full min-h-[320px] sm:min-h-[360px] md:min-h-[380px] lg:min-h-[400px]">
      {/* Hover effect background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-[#00CBB8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Icon Container */}
      <div
        className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-full bg-opacity-20 group-hover:scale-110 transition-transform duration-500 relative z-10"
        style={{ backgroundColor: `${iconColor}33` }}
      >
        <div
          className="p-2 sm:p-3 rounded-full flex items-center justify-center transition-all duration-500 group-hover:rotate-12"
          style={{ backgroundColor: iconColor }}
        >
          <span className="text-2xl sm:text-3xl text-white">
            {icon === "document" && <IoMdDocument />}
            {icon === "calender" && <FaCalendarAlt />}
            {icon === "group" && <MdGroups />}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center w-full px-2 sm:px-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#2F327D] mb-3 sm:mb-4 group-hover:text-[#00CBB8] transition-colors duration-500 relative z-10">
          {title}
        </h2>
        <p className="text-[#2F327D]/80 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 relative z-10">
          {description}
        </p>
      </div>

      {/* Animated underline */}
      <div className="w-16 h-1 bg-[#00CBB8]/30 group-hover:bg-[#00CBB8] transition-all duration-500 scale-x-75 group-hover:scale-x-100 relative z-10"></div>

      {/* Corner accents */}
      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 w-2 sm:w-3 h-2 sm:h-3 border-t-2 border-l-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75"></div>
      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-2 sm:w-3 h-2 sm:h-3 border-t-2 border-r-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150"></div>
      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 w-2 sm:w-3 h-2 sm:h-3 border-b-2 border-l-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-225"></div>
      <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 w-2 sm:w-3 h-2 sm:h-3 border-b-2 border-r-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
    </div>
  );
};

export default CloudSoftwareCard;

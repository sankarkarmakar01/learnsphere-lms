import React from "react";

const OurSuccessCard = ({ count, title }) => {
  return (
    <div className="w-full sm:w-auto flex justify-center items-center flex-col p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group border border-white hover:border-[#00CBB8]/20 relative overflow-hidden">
      {/* Hover effect background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-[#00CBB8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Count with gradient */}
      <div className="relative">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-center bg-gradient-to-r from-[#2F327D] to-[#00CBB8] bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 relative z-10">
          {count}
        </h1>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#00CBB8]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
      </div>

      {/* Title */}
      <h2 className="text-xl sm:text-2xl font-semibold text-center text-[#2F327D] mt-6 group-hover:text-[#00CBB8] transition-colors duration-300 relative z-10">
        {title}
      </h2>

      {/* Animated underline */}
      <div className="w-16 h-1 bg-[#00CBB8]/30 mt-6 group-hover:bg-[#00CBB8] transition-all duration-500 scale-x-75 group-hover:scale-x-100 relative z-10"></div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-225"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00CBB8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
    </div>
  );
};

export default OurSuccessCard;

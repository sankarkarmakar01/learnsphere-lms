import React from "react";
import { Link } from "react-router-dom";

const WhatIsSectionCard = ({ title, image, buttonText, link }) => {
  return (
    <div className="w-full max-w-md relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
      {/* Image with zoom effect on hover */}
      <div className="aspect-w-16 aspect-h-9 w-full h-0 pb-[56.25%] relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2F327D]/80 to-transparent opacity-90"></div>
      </div>

      {/* Overlay content */}
      <div className="absolute inset-0 flex flex-col justify-end items-center text-center p-8">
        <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-6 tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          {title}
        </h1>
        <span
          href={link}
          className="relative px-8 py-3 bg-white text-[#2F327D] font-semibold rounded-full hover:bg-transparent hover:text-white border-2 border-white transition-all duration-300 shadow-lg hover:shadow-xl text-lg overflow-hidden"
        >
          <Link to="/courses">
            <span className="relative z-10">{buttonText}</span>
          </Link>
          <span className="absolute inset-0 bg-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        </span>
      </div>

      {/* Corner accents */}
      <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75"></div>
      <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150"></div>
      <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-225"></div>
      <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
    </div>
  );
};

export default WhatIsSectionCard;

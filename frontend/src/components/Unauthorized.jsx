import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaArrowLeft } from "react-icons/fa";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A] px-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 rounded-full filter blur-3xl"></div>
      
      <div className="w-full max-w-lg bg-[#1E293B]/70 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8 md:p-12 text-center shadow-2xl relative z-10">
        {/* Glow dots */}
        <div className="absolute -top-3 -left-3 w-6 h-6 bg-red-500 rounded-full filter blur-md opacity-40 animate-pulse"></div>
        <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-orange-500 rounded-full filter blur-md opacity-40 animate-pulse delay-500"></div>

        {/* Shield Icon container */}
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 mb-8 relative group">
          <div className="absolute inset-0 rounded-full bg-red-500/10 scale-110 blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
          <FaShieldAlt className="text-5xl text-red-500 group-hover:scale-110 transition-transform duration-300" />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-3">
          Access Restricted
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-base leading-relaxed mb-8">
          You do not have the required permissions to access this section. Please contact your administrator if you believe this is an error, or head back to safety.
        </p>

        {/* Return Button */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white shadow-lg shadow-red-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 hover:shadow-red-500/30"
          >
            <FaArrowLeft className="text-sm" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;

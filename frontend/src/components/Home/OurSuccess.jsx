import React from "react";
import OurSuccessCard from "./OurSuccessCard";

const OurSuccess = () => {
  return (
    <section className="w-full py-12 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(to right, #2F327D 1px, transparent 1px), linear-gradient(to bottom, #2F327D 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* Gradient accent circles (subtle) */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-[#00CBB8]/10 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-[#2F327D]/10 blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="relative inline-block">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold pb-4 text-[#2F327D]">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] animate-text-glow">
              Success
            </span>
          </h1>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] rounded-full"></div>
        </div>
        <p className="mx-auto text-lg sm:text-xl text-[#2F327D]/80 max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl leading-relaxed mt-6">
          Join thousands of learners who transformed their careers with our
          flexible, high-quality e-learning platform. Your success story starts
          here!
        </p>
      </div>
      <div className="max-w-7xl mx-auto pt-12 sm:pt-16 md:pt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 px-4 sm:px-6 relative z-10">
        <OurSuccessCard count="100+" title="Courses" />
        <OurSuccessCard count="10K+" title="Students" />
        <OurSuccessCard count="25+" title="Expert Teachers" />
        <OurSuccessCard count="10+" title="Years of Experience" />
      </div>
    </section>
  );
};

export default OurSuccess;

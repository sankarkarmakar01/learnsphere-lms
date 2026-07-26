import React from "react";
import FeaturesCard1 from "./FeaturesCard1";
import FeaturesCard2 from "./FeaturesCard2";
import FeaturesCard3 from "./FeaturesCard3";
import FeaturesCard4 from "./FeaturesCard4";
import FeaturesCard5 from "./FeaturesCard5";

const OurFeatures = () => {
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
        <div className="absolute top-1/4 -left-20 w-64 h-64 rounded-full bg-[#00CBB8]/10 blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-20 w-80 h-80 rounded-full bg-[#2F327D]/10 blur-3xl"></div>
      </div>

      <div className="max-w-[90%] xl:max-w-[85%] 2xl:max-w-[80%] mx-auto relative z-10">
        {/* Heading Section - Full width */}
        <div className="w-full text-center mb-12 lg:mb-16">
          <div className="relative inline-block">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold pb-4 text-[#2F327D]">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] animate-text-glow">
                Features
              </span>
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] rounded-full"></div>
          </div>
          <p className="mx-auto text-base sm:text-lg text-[#2F327D]/80 max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl mt-6">
            This very extraordinary feature, can make learning activities more
            efficient
          </p>
        </div>

        {/* Features Cards - 90% width container */}
        <div className="w-full space-y-12 md:space-y-16">
          <div className="w-full">
            <FeaturesCard1 />
          </div>
          <div className="w-full">
            <FeaturesCard2 />
          </div>
          <div className="w-full">
            <FeaturesCard3 />
          </div>
          <div className="w-full">
            <FeaturesCard4 />
          </div>
          <div className="w-full">
            <FeaturesCard5 />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurFeatures;

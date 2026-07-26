import React from "react";
import WhatIsSectionCard from "./WhatIsSectionCard";

const WhatIsSection = () => {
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

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading Section */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="relative inline-block">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold pb-4 text-[#2F327D]">
              What is{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] animate-text-glow">
                LearnSphere?
              </span>
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] rounded-full"></div>
          </div>
          <p className="mx-auto text-base sm:text-lg text-[#2F327D]/80 max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl mt-6">
            LearnSphere is a platform that allows educators to create online
            classes whereby they can store the course materials online; manage
            assignments, quizzes and exams; monitor due dates; grade results and
            provide students with feedback all in one place.
          </p>
        </div>

        {/* Cards Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mx-auto justify-items-center">
          <WhatIsSectionCard
            title="FOR INSTRUCTORS"
            image="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            buttonText="Start a class today"
            link="/"
          />
          <WhatIsSectionCard
            title="FOR STUDENTS"
            image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            buttonText="Enroll Now"
            link="/"
          />
        </div>
      </div>
    </section>
  );
};

export default WhatIsSection;

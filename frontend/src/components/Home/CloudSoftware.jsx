import React from "react";
import CloudSoftwareCard from "./CloudSoftwareCard";

const CloudSoftware = () => {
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

      <div className="max-w-6xl mx-auto text-center mb-12 md:mb-16 lg:mb-20 relative z-10">
        <div className="relative inline-block">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F327D] mb-4">
            All-In-One{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] animate-text-glow">
              Cloud Software.
            </span>
          </h1>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] rounded-full"></div>
        </div>
        <p className="mx-auto text-base sm:text-lg text-[#2F327D]/80 max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl pt-6">
          LearnSphere is your all-in-one cloud solution for seamless
          e-learning—teach, learn, and collaborate from anywhere, anytime.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {/* Card 1 */}
          <div className="w-full">
            <CloudSoftwareCard
              title="Online Billing, Invoicing, & Contracts"
              description="Simple and secure control of your organization's financial and legal transactions. Send customized invoices and contracts"
              icon="document"
              iconColor="#5B72EE"
            />
          </div>

          {/* Card 2 - With vertical offset on tablet */}
          <div className="w-full md:mt-12 lg:mt-0">
            <CloudSoftwareCard
              title="Easy Scheduling & Attendance Tracking"
              description="Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance"
              icon="calender"
              iconColor="#00CBB8"
            />
          </div>

          {/* Card 3 */}
          <div className="w-full">
            <CloudSoftwareCard
              title="Customer Tracking With Their Full Record"
              description="Automate and track emails to individuals or groups. Skilline's built-in system helps organize your organization"
              icon="group"
              iconColor="#29B9E7"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CloudSoftware;

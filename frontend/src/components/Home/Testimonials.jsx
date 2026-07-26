import React, { useState } from "react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      heading: "What Students Say?",
      review:
        "The lessons were so engaging and helped me improve my grades significantly. I feel much more confident now!",
      name: "Alex Johnson",
      role: "Student at Harvard University",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      heading: "Teacher's Feedback",
      review:
        "This platform has made teaching so much easier. The resources are top-notch and my students love it!",
      name: "Sarah Miller",
      role: "Teacher at Stanford High",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      heading: "Parent's Review",
      review:
        "I've seen a huge improvement in my child's learning. The program is well-structured and supportive.",
      name: "Emily Davis",
      role: "Parent of 10th grader",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 4,
      heading: "Administrator's View",
      review:
        "Our school's performance metrics have improved by 30% since implementing this platform district-wide.",
      name: "Michael Brown",
      role: "School Administrator",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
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
        <div className="text-center mb-12 md:mb-16">
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F327D] mb-4">
              What People Are Saying
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] rounded-full"></div>
          </div>
          <p className="text-lg text-[#2F327D]/80 max-w-3xl mx-auto pt-6">
            Hear from our students, teachers, and parents about their
            experiences
          </p>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 items-center justify-center rounded-full bg-white shadow-lg hover:bg-[#00CBB8]/10 text-[#2F327D] transition-all duration-300 hover:scale-110 border border-[#00CBB8]/20"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 items-center justify-center rounded-full bg-white shadow-lg hover:bg-[#00CBB8]/10 text-[#2F327D] transition-all duration-300 hover:scale-110 border border-[#00CBB8]/20"
            aria-label="Next testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Testimonial Carousel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-[#00CBB8]/20 hover:shadow-lg transition-all duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
                      <div className="flex flex-col justify-center space-y-6">
                        <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2]">
                          {testimonial.heading}
                        </h3>
                        <blockquote className="text-lg md:text-xl text-[#2F327D]/80">
                          "{testimonial.review}"
                        </blockquote>
                        <div className="mt-4">
                          <p className="text-lg font-semibold text-[#2F327D]">
                            {testimonial.name}
                          </p>
                          <p className="text-[#2F327D]/60">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="relative group">
                          <div className="absolute -inset-4 bg-[#00CBB8]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="relative w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-white shadow-lg transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Arrows */}
        <div className="flex justify-center mt-8 md:hidden space-x-4">
          <button
            onClick={handlePrev}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-[#00CBB8]/10 text-[#2F327D] transition-all duration-300 border border-[#00CBB8]/20"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-[#00CBB8]/10 text-[#2F327D] transition-all duration-300 border border-[#00CBB8]/20"
            aria-label="Next testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "bg-gradient-to-r from-[#00CBB8] to-[#4CE0D2] w-6"
                  : "bg-[#2F327D]/20"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

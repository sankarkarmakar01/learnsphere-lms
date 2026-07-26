import React from "react";

const LatestNews = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Grid lines background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(to right, #2F327D 1px, transparent 1px), linear-gradient(to bottom, #2F327D 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Latest <span className="text-blue-600">Education News</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest developments in education technology
            and learning innovations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured News (Left) */}
          <div className="lg:col-span-2">
            <div className="relative group overflow-hidden rounded-2xl shadow-xl h-full">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Virtual classroom technology"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <span className="inline-block px-4 py-1 bg-blue-600 text-white text-sm font-bold rounded-full mb-3">
                  BREAKING NEWS
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  EduTech Inc. Secures $25 Million for Virtual Classroom
                  Expansion
                </h3>
                <p className="text-gray-200 mb-4">
                  The funding will accelerate development of AI-powered tutoring
                  tools and expand access to underserved communities worldwide.
                </p>
                <button className="flex items-center text-white font-medium group">
                  Read full story
                  <svg
                    className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Side News (Right) */}
          <div className="space-y-6">
            {/* News Item 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80"
                    alt="Students collaborating"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="sm:w-2/3 p-6">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full mb-2">
                    PARTNERSHIP
                  </span>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    StudySync Partners with 500+ Schools for Digital Learning
                  </h4>
                  <p className="text-gray-600 text-sm mb-3">
                    The platform will provide digital resources to enhance
                    remote education for students globally.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>2 hours ago</span>
                    <span className="mx-2">•</span>
                    <span>3 min read</span>
                  </div>
                </div>
              </div>
            </div>

            {/* News Item 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                    alt="EdTech funding"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="sm:w-2/3 p-6">
                  <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 text-xs font-bold rounded-full mb-2">
                    FUNDING
                  </span>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Global Learning Platform Raises $15M for Study Tools
                  </h4>
                  <p className="text-gray-600 text-sm mb-3">
                    The investment will enhance interactive learning features
                    and expand to new markets.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>5 hours ago</span>
                    <span className="mx-2">•</span>
                    <span>4 min read</span>
                  </div>
                </div>
              </div>
            </div>

            {/* News Item 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80"
                    alt="EdTech startups"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="sm:w-2/3 p-6">
                  <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded-full mb-2">
                    INVESTMENT
                  </span>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Former EdBoard CEO Launches $10M EdTech Fund
                  </h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Focused on supporting innovative startups that improve
                    student outcomes and accessibility.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>1 day ago</span>
                    <span className="mx-2">•</span>
                    <span>5 min read</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

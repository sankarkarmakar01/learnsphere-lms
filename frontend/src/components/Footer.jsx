import React from "react";
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from "react-icons/fi";
import { FaLinkedin, FaGithub, FaYoutube, FaArrowRight } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io";

const Footer = () => {
  const quickLinks = [
    { name: "Home", goto: "/" },
    { name: "Courses", goto: "/courses" },
    { name: "Quiz", goto: "/quizze" },
    { name: "Blog", goto: "/blog" },
    { name: "Forum", goto: "/forum" },
    { name: "Contact Us", goto: "/contact" },
  ];

  const contactInfo = [
    {
      icon: <FiMapPin className="text-blue-400" />,
      text: "123 Education St, Tech City, TC 10001",
    },
    { icon: <FiPhone className="text-blue-400" />, text: "+1 (555) 123-4567" },
    { icon: <FiClock className="text-blue-400" />, text: "Everyday: 24 x 7" },
  ];

  const legalLinks = [
    { name: "Privacy Policy" },
    { name: "Terms of Service" },
    { name: "Cookies" },
  ];

  const socialIcons = [
    {
      icon: <FaLinkedin className="hover:text-blue-400" />,
      link: "https://www.linkedin.com/in/sankar-karmakar-41360328a/",
    },
    {
      icon: <IoLogoFacebook className="hover:text-blue-400" />,
      link: "https://www.facebook.com/profile.php?id=61575847251276",
    },
    {
      icon: <FaGithub className="hover:text-blue-400" />,
      link: "https://github.com/sankarkarmakar01",
    },
    {
      icon: <FaYoutube className="hover:text-blue-400" />,
      link: "https://www.youtube.com/@codebysankar01",
    },
  ];

  return (
    <footer className="bg-[#252641] text-gray-300 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg shadow-lg">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22 16.25v-8.5c0-.96-.78-1.75-1.75-1.75h-8.5c-.96 0-1.75.79-1.75 1.75v8.5c0 .96.79 1.75 1.75 1.75h8.5c.97 0 1.75-.79 1.75-1.75z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 2.75c0-.96-.79-1.75-1.75-1.75h-8.5C.78 1 0 1.79 0 2.75v8.5c0 .96.78 1.75 1.75 1.75h8.5c.96 0 1.75-.79 1.75-1.75v-8.5zM22 22.75v-8.5c0-.96-.78-1.75-1.75-1.75h-8.5c-.96 0-1.75.79-1.75 1.75v8.5c0 .96.79 1.75 1.75 1.75h8.5c.97 0 1.75-.79 1.75-1.75z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300">
                LearnSphere
              </h2>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Professional virtual classroom solutions for modern education
              needs.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-blue-400 after:to-blue-300">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.goto}
                    className="text-sm text-gray-400 hover:text-white transition-all duration-300 flex items-center gap-3 group"
                  >
                    <FaArrowRight className="text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
                    <span className="group-hover:translate-x-2 transition-all duration-300">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-blue-400 after:to-blue-300">
              Contact
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="mt-0.5 flex-shrink-0">{item.icon}</span>
                  <span className="text-sm text-gray-400 leading-relaxed hover:text-white transition-colors duration-300">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-blue-400 after:to-blue-300">
              Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Get the latest updates on new courses and features.
            </p>
            <form className="flex flex-col gap-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 bg-[#2e2f52] text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-lg transition-all duration-300"
                  required
                />
                <FiMail className="absolute right-4 top-3.5 text-gray-400" />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <span>Send</span>
                <FiSend className="text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Legal Footer */}
        <div className="border-t border-[#3a3b5a] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} LearnSphere. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 md:gap-6">
            {legalLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-xs text-gray-400 hover:text-white transition-colors duration-300 hover:underline"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

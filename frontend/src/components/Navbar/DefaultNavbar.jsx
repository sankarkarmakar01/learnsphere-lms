import React, { useState } from "react";
import { FaUserGraduate, FaUserPlus } from "react-icons/fa";
import { MdLogin, MdHome, MdArticle, MdContacts } from "react-icons/md";
import { Link } from "react-router-dom";
import MobileNavLink from "./MobileNavLink";
import NavLink from "./NavLink";

const DefaultNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="w-full h-auto bg-gradient-to-r from-[#2F327D] to-[#1a1d4b] flex justify-between items-center px-4 md:px-16 py-3 text-white sticky top-0 z-50 shadow-lg backdrop-blur-sm bg-white/10 border-b border-white/10">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <Link to="/">
          <h1 className="font-bold text-2xl tracking-tight">
            LEARN<span className="text-[#00CBB8] text-4xl">S</span>PHERE
          </h1>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex gap-8 items-center text-lg">
        <div className="flex gap-8 capitalize font-medium">
          <NavLink to="/" icon={<MdHome className="text-xl" />} text="Home" />
          <NavLink
            to="/courses"
            icon={<FaUserGraduate className="text-xl" />}
            text="Courses"
          />
          <NavLink
            to="/blog"
            icon={<MdArticle className="text-xl" />}
            text="Blog"
          />
          <NavLink
            to="/contact"
            icon={<MdContacts className="text-xl" />}
            text="Contact Us"
          />
        </div>

        <div className="flex gap-3 ml-6 items-center">
          {/* Login Button */}
          <Link
            to="/login"
            className="relative px-5 py-2.5 rounded-lg font-medium group overflow-hidden transition-all duration-300 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#00CBB8]/50 text-white"
          >
            <span className="relative z-10 flex items-center gap-2 group-hover:text-[#00CBB8]">
              <MdLogin className="transition-all duration-300 group-hover:stroke-[#00CBB8]" />
              <span className="transition-colors duration-300 group-hover:text-[#00CBB8]">
                Login
              </span>
            </span>
            <span className="absolute inset-0 bg-[#00CBB8] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
            <span className="absolute bottom-0 left-1/2 h-0.5 bg-[#00CBB8] w-0 group-hover:w-4/5 group-hover:left-[10%] transition-all duration-300"></span>
          </Link>

          {/* Divider */}
          <div className="h-6 w-px bg-white/20"></div>

          {/* Sign Up Button */}
          <Link
            to="/signup"
            className="relative px-6 py-2.5 rounded-lg font-semibold group overflow-hidden transition-all duration-300 bg-gradient-to-br from-[#00CBB8] to-[#4CE0D2] hover:from-[#00b8a6] hover:to-[#3ac9b8] text-[#2F327D] shadow-md hover:shadow-[#00CBB8]/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              <FaUserPlus className="transition-all duration-300 group-hover:stroke-[#2F327D]" />
              <span>Sign Up</span>
            </span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            <span className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-white/30 transition-all duration-300"></span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={toggleMenu}
          className="text-white focus:outline-none transition-transform duration-300 hover:scale-110 p-2 rounded-lg bg-white/10 backdrop-blur-sm"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-gradient-to-b from-[#2F327D] to-[#1a1d4b] z-50 px-6 py-4 shadow-xl overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col gap-3 capitalize font-medium border-b border-white/10 pb-4">
          <MobileNavLink
            to="/"
            icon={<MdHome />}
            text="Home"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/courses"
            icon={<FaUserGraduate />}
            text="Courses"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/blog"
            icon={<MdArticle />}
            text="Blog"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/contact"
            icon={<MdContacts />}
            text="Contact Us"
            toggleMenu={toggleMenu}
          />
        </div>
        <div className="mt-4 flex flex-col gap-3">
          <Link
            to="/login"
            className="w-full text-center py-2 rounded-lg font-medium text-white hover:text-[#00CBB8] transition-colors duration-300"
            onClick={toggleMenu}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="w-full text-center py-2 rounded-lg font-medium bg-[#00CBB8] text-[#2F327D] hover:bg-[#00b8a6] transition-colors duration-300"
            onClick={toggleMenu}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default DefaultNavbar;

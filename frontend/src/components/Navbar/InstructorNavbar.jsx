import React, { useContext, useState } from "react";
import {
  MdDashboard,
  MdCreate,
  MdForum,
  MdContacts,
  MdLogout,
  MdHome,
  MdArticle,
} from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { FaRegCircleQuestion } from "react-icons/fa6";
import NavLink from "./NavLink";
import MobileNavLink from "./MobileNavLink";

const InstructorNavbar = ({ userRole }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogOut = () => {
    console.log("Teacher logged out");
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full h-auto bg-gradient-to-r from-[#2F327D] to-[#1a1d4b] flex justify-between items-center px-4 md:px-16 py-3 text-white sticky top-0 z-50 shadow-lg backdrop-blur-sm bg-white/10 border-b border-white/10">
      {/* Logo with teacher badge */}
      <div className="flex items-center space-x-2">
        <Link to="/">
          <h1 className="font-bold text-2xl tracking-tight">
            LEARN<span className="text-[#00CBB8] text-4xl">S</span>PHERE
          </h1>
        </Link>
        <span className="bg-amber-500 text-[#2F327D] text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wide">
          {userRole}
        </span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex gap-8 items-center text-md">
        <div className="flex gap-8 capitalize font-medium">
          <NavLink to="/" icon={<MdHome className="text-lg" />} text="Home" />
          <NavLink
            to="/instructor-dashboard"
            icon={<MdDashboard className="text-xl" />}
            text="Dashboard"
          />
          <NavLink
            to="/create-course"
            icon={<MdCreate className="text-xl" />}
            text="Create Course"
          />
          <NavLink
            to="/quizze"
            icon={<FaRegCircleQuestion className="text-xl" />}
            text="Create Quiz"
          />
          <NavLink
            to="/create-blog"
            icon={<MdArticle className="text-xl" />}
            text="Create Blog"
          />
          <NavLink
            to="/forum"
            icon={<MdForum className="text-xl" />}
            text="Forum"
          />
          <NavLink
            to="/contact"
            icon={<MdContacts className="text-xl" />}
            text="Contact Us"
          />
        </div>

        {/* Logout Button */}
        <div className="ml-4">
          <button
            onClick={handleLogOut}
            className="relative px-6 py-2.5 rounded-lg font-semibold group overflow-hidden transition-all duration-300 bg-gradient-to-br from-[#FF6B6B] to-[#FF8E8E] hover:from-[#FF5757] hover:to-[#FF7B7B] text-white shadow-md hover:shadow-[#FF6B6B]/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              <MdLogout className="text-lg transition-transform duration-300 group-hover:scale-110" />
              <span>Log Out</span>
            </span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            <span className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-white/30 transition-all duration-300"></span>
          </button>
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
            icon={<MdHome className="text-xl" />}
            text="Home"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/instructor-dashboard"
            icon={<MdDashboard className="text-xl" />}
            text="Dashboard"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/create-course"
            icon={<MdCreate className="text-xl" />}
            text="Create Course"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/quizze"
            icon={<FaRegCircleQuestion className="text-xl" />}
            text="Create Quiz"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/create-blog"
            icon={<MdArticle className="text-xl" />}
            text="Create Blog"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/forum"
            icon={<MdForum className="text-xl" />}
            text="Forum"
            toggleMenu={toggleMenu}
          />
          <MobileNavLink
            to="/contact"
            icon={<MdContacts className="text-xl" />}
            text="Contact Us"
            toggleMenu={toggleMenu}
          />
        </div>
        <div className="mt-4">
          <button
            onClick={() => {
              handleLogOut();
              toggleMenu();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white font-medium hover:opacity-90 transition-opacity duration-300"
          >
            <MdLogout className="text-lg" />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default InstructorNavbar;

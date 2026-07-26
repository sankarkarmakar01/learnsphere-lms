import React from "react";
import { Link } from "react-router-dom";

const NavLink = ({ to, icon, text }) => (
  <Link
    to={to}
    className="relative group hover:text-[#00CBB8] transition-all duration-300 flex items-center gap-2"
  >
    {icon}
    {text}
    <span className="absolute left-0 bottom-0 h-0.5 bg-[#00CBB8] w-0 group-hover:w-full transition-all duration-300"></span>
  </Link>
);

export default NavLink;

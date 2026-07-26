import React from "react";
import { Link } from "react-router-dom";

const MobileNavLink = ({ to, icon, text, toggleMenu }) => (
  <Link
    to={to}
    onClick={toggleMenu}
    className="flex items-center py-3 px-4 rounded-lg hover:bg-white/10 transition-all duration-300 text-lg"
  >
    <span className="mr-4">{icon}</span>
    {text}
  </Link>
);

export default MobileNavLink;

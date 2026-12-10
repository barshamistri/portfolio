import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          Barsha<span className="text-purple-500"> Mistri</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">

          <Link
            to="/"
            className="text-purple-400 hover:text-purple-300 transition"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-gray-300 hover:text-purple-400 transition"
          >
            About
          </Link>

          <Link
            to="/skills"
            className="text-gray-300 hover:text-purple-400 transition"
          >
            Skills
          </Link>

          <Link
            to="/projects"
            className="text-gray-300 hover:text-purple-400 transition"
          >
            Projects
          </Link>

          <Link
            to="/contact"
            className="text-gray-300 hover:text-purple-400 transition"
          >
            Contact
          </Link>

        </div>

        {/* Download CV */}
        <a
          href="/Barsha-Mistri-CV.pdf"
          download
          className="hidden md:block bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition"
        >
          Download CV
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
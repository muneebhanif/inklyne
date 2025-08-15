import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "How it Works", path: "/how-it-works" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center space-x-2 ${isActive ? "text-blue-600" : "text-gray-800"}`
              }
            >
              <span className="font-bold text-xl">inklyne.ai</span>
            </NavLink>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive ? "text-blue-600" : "text-gray-600"
                  } hover:text-blue-600 transition-colors`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Try it Free button (desktop) */}
          <div className="hidden md:flex items-center">
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors ${
                  isActive ? "ring-2 ring-blue-300" : ""
                }`
              }
            >
              Try it Free
            </NavLink>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-gray-100 transition-colors"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block text-sm font-medium ${
                    isActive ? "text-blue-600" : "text-gray-600"
                  } hover:text-blue-600 transition-colors`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink
              to="/pricing"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors ${
                  isActive ? "ring-2 ring-blue-300" : ""
                }`
              }
            >
              Try it Free
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

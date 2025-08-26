import React, { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "./Navbar.css"; // Assuming you have a CSS file for Navbar styles

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const navLinks = [
    { name: "Show Up Smarter", path: "/" },
    { name: "How it Works", path: "/how-it-works" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" }
  ];

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-[#A6ACB1]/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-[#BDC3C7] py-2">
      <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1400px" }}>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center space-x-2 ${
                  isActive ? "text-[#2C3E50]" : "text-gray-800"
                }`
              }
            >
              <div className="flex items-center">
                {/* Logo Image */}
                <img
                  src="/logo.png"
                  alt="Inklyne.ai Logo"
                  className="h-[25vh] w-auto object-contain mt-1 pt-1"
                  style={{
                    maxWidth: "26vh",
                    filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.1))"
                  }}
                />
              </div>
            </NavLink>
          </div>

          {/* Desktop nav - Moved to the right */}
          <div className="flex items-center">
            <nav className="hidden md:flex items-center space-x-5 mr-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `text-[17px] font-medium ${
                      isActive ? "text-[#2C3E50]" : "text-gray-600"
                    } hover:text-[#2C3E50] transition-colors`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Auth buttons (desktop) */}
            <div className="hidden md:flex items-center space-x-4">
              <NavLink
                to="/register"
                className="bg-[#2C3E50] text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#34495E] transition-colors"
              >
                Get Started
              </NavLink>
            </div>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-[#2C3E50] hover:bg-[#BDC3C7]/50 transition-colors"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {menuOpen ? (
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
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#A6ACB1] border-t border-[#BDC3C7]">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block text-sm font-medium ${
                    isActive ? "text-[#2C3E50]" : "text-gray-600"
                  } hover:text-[#2C3E50] transition-colors`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#2C3E50] text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#34495E] transition-colors"
            >
              Get Started
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
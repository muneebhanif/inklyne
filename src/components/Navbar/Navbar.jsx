import React, { useState } from "react";
import { Link } from "react-router-dom";
import HowItWorks from "../../Pages/How-it-works";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        
        {/* Navbar Row */}
        <div className="flex justify-between items-center h-16 w-full">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-blue-700 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center">
              I
            </div>
            <span className="font-bold text-gray-900">Inklyne.ai</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center h-16 space-x-6">
  <Link to="/" className="flex items-center text-blue-700 font-medium h-full">Home</Link>
  <Link to="/How-it-works" className="flex items-center text-gray-500 hover:text-blue-700 h-full">How It Works</Link>
  <Link to="/pricing" className="flex items-center text-gray-500 hover:text-blue-700 h-full">Pricing</Link>
  <Link to="/blog" className="flex items-center text-gray-500 hover:text-blue-700 h-full">Blog</Link>
  <Link to="/about" className="flex items-center text-gray-500 hover:text-blue-700 h-full">About</Link>
  <Link to="/contact" className="flex items-center text-gray-500 hover:text-blue-700 h-full">Contact</Link>
  <Link
    to="/signup"
    className="flex items-center bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
  >
    Try It Free
  </Link>
</div>

          {/* Mobile Burger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="focus:outline-none text-gray-700"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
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

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center space-y-2 px-4 py-3">
          <Link to="/" className="text-blue-700">Home</Link>
          <Link to="/how-it-works" className="text-gray-500 hover:text-blue-700">How It Works</Link>
          <Link to="/pricing" className="text-gray-500 hover:text-blue-700">Pricing</Link>
          <Link to="/blog" className="text-gray-500 hover:text-blue-700">Blog</Link>
          <Link to="/about" className="text-gray-500 hover:text-blue-700">About</Link>
          <Link to="/contact" className="text-gray-500 hover:text-blue-700">Contact</Link>
          <Link
            to="/signup"
            className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
          >
            Try It Free
          </Link>
        </div>
      </div>
    </nav>
  );
}

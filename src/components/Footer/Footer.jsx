import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#F4F8FC] py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between">
          {/* Left Column - Branding */}
          <div className="mb-8 md:mb-0">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Inklyne.ai</h2>
            <p className="text-gray-600">Your Personal Thought Leadership Assistant</p>
          </div>

          {/* Right Column - Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 ">
            {/* Product Column */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">How It Works</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Pricing</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Features</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">About</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Blog</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Contact</a></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2025 Inklyne.ai. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
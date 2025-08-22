import React from "react";
import { Twitter, Linkedin, Github, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white mt-2.5 pt-1.5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-gray-900">inklyne.ai</h3>
            <p className="text-sm text-gray-600 max-w-xs">
              Automated Thought Leadership: Empowering your brand with AI-driven content solutions
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a
                href="https://twitter.com/inklyneai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-500 transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com/company/inklyneai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-700 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/inklyneai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Product Section */}
          <div>
            <h4 className="font-semibold text-gray-900 text-base uppercase tracking-wide">Product</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="/how-it-works"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  How it Works
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="/features"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h4 className="font-semibold text-gray-900 text-base uppercase tracking-wide">Company</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="/about"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h4 className="font-semibold text-gray-900 text-base uppercase tracking-wide">Legal</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="/privacy"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Inklyne AI. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center">
            Made with <Heart size={16} className="text-red-500 mx-1" /> by Inklyne Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
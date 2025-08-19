import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600">404</h1>
          <h2 className="text-3xl font-semibold text-gray-800 mt-4">Page Not Found</h2>
          <p className="text-gray-600 mt-2 max-w-md mx-auto">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
          >
            Go Back Home
          </Link>
          
          <div className="text-sm text-gray-500">
            Or try these pages:
          </div>
          
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/how-it-works"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              How It Works
            </Link>
            <Link
              to="/pricing"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Pricing
            </Link>
            <Link
              to="/blogs"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Blogs
            </Link>
            <Link
              to="/about"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
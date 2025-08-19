import React from "react";

const Newsletter = () => (
<div className="bg-gradient-to-r from-[#00579E] to-[#00579E] text-white rounded-lg p-8 md:p-12 lg:p-16 text-center shadow-lg">
    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight">
      Never Miss an Insight
    </h2>
    <p className="mt-4 max-w-xl mx-auto text-base md:text-lg text-blue-100">
      Get our latest thought leadership strategies delivered to your inbox weekly.
    </p>

    <form className="mt-6 md:mt-8 max-w-lg mx-auto flex flex-col sm:flex-row gap-3 sm:gap-0">
      <input
        type="email"
        placeholder="Enter your email"
        required
        pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
        className="flex-grow px-5 py-3 rounded-md sm:rounded-l-md sm:rounded-r-none border border-transparent text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-300 focus:outline-none"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-md sm:rounded-l-none sm:rounded-r-md hover:bg-blue-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-600 focus:ring-white"
      >
        Subscribe
      </button>
    </form>
  </div>
);

export default Newsletter;
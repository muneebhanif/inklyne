import React from "react";
import { Target, Sparkles, MessageSquare, Users } from "lucide-react";

const OurPurpose = () => {
  return (
    <div className="mx-auto mb-0 mt-0 bg-[#F4F7FA]">
      <div className="relative bg-[#F4F7FA]rounded-2xl overflow-hidden  p-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-8">
            <div className="bg-blue-100 p-4 rounded-full">
              <Target className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="text-blue-600">Purpose</span>
          </h2>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-8 text-lg text-gray-700">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
            <span className="bg-blue-100 rounded-full p-3 mb-4 sm:mb-0 sm:mr-6 flex-shrink-0">
              <Users className="w-6 h-6 text-blue-600" />
            </span>
            <p className="text-gray-700">
              At Inklyne, we believe your expertise should be heard, not hidden by writer's block or content anxiety. Your ideas deserve to shape conversations and build influence.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
            <span className="bg-blue-100 rounded-full p-3 mb-4 sm:mb-0 sm:mr-6 flex-shrink-0">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </span>
            <p className="text-gray-700">
              We've engineered an AI platform that transforms your experience into compelling thought leadership consistently, authentically, and without the hours of writing.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
            <span className="bg-blue-100 rounded-full p-3 mb-4 sm:mb-0 sm:mr-6 flex-shrink-0">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </span>
            <p className="text-gray-700">
              Whether you're building a personal brand, growing your business, or advancing your career, Inklyne helps you show up with confidence and impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurPurpose;
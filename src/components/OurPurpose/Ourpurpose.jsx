import React from "react";
import { Target, Sparkles, MessageSquare, Users } from "lucide-react";

const OurPurpose = () => {
  return (
    <div className="max-w-6xl mx-auto mb-20 mt-5 bg-[#F4F7FA]">
      <div className="relative bg-gradient-to-br from-[#304457] to-[#2a3b4e] rounded-2xl overflow-hidden shadow-2xl">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#3498DB] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#2980B9] rounded-full filter blur-3xl"></div>
        </div>
        
        {/* Animated elements */}
        <div className="absolute top-6 right-6 opacity-20">
          <Sparkles className="w-16 h-16 text-[#B7BCC0] animate-pulse" />
        </div>
        <div className="absolute bottom-6 left-6 opacity-20">
          <MessageSquare className="w-12 h-12 text-[#3498DB] animate-pulse" />
        </div>
        
        <div className="relative z-10 py-16 px-6 sm:px-12 text-center">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#3498DB] rounded-full opacity-30 blur-lg animate-pulse"></div>
              <div className="relative bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-[#B7BCC0]/30">
                <Target className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Our <span className="text-[#3498DB]">Purpose</span>
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6 text-lg text-[#B7BCC0]">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
              <span className="bg-[#3498DB]/20 rounded-lg p-2 mb-3 sm:mb-0 sm:mr-4 sm:mt-1 flex-shrink-0">
                <Users className="w-5 h-5 text-[#3498DB]" />
              </span>
              <p>
                At Inklyne, we believe your expertise should be heard, not hidden by writer's block or content anxiety. Your ideas deserve to shape conversations and build influence.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
              <span className="bg-[#3498DB]/20 rounded-lg p-2 mb-3 sm:mb-0 sm:mr-4 sm:mt-1 flex-shrink-0">
                <Sparkles className="w-5 h-5 text-[#3498DB]" />
              </span>
              <p>
                We've engineered an AI platform that transforms your experience into compelling thought leadership consistently, authentically, and without the hours of writing.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
              <span className="bg-[#3498DB]/20 rounded-lg p-2 mb-3 sm:mb-0 sm:mr-4 sm:mt-1 flex-shrink-0">
                <MessageSquare className="w-5 h-5 text-[#3498DB]" />
              </span>
              <p>
                Whether you're building a personal brand, growing your business, or advancing your career, Inklyne helps you show up with confidence and impact.
              </p>
            </div>
          </div>
          
          
        </div>
      </div>
    </div>
  );
};

export default OurPurpose;
import React from 'react';
import { Target } from 'lucide-react';

function OurMission() {
  return (
    <>
      <section className="mb-16 mt-5 text-center bg-[#F4F7FA] backdrop-blur-md border border-white/30 rounded-2xl py-12 px-6 sm:px-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-3">
          <Target className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
          Our Mission
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
          We believe every professional deserves strategic insights. Our mission is to empower individuals and businesses to enhance their LinkedIn presence and achieve their career and business goals.
        </p>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
          Inklyne.ai is dedicated to providing expert advice, practical tools, and data driven strategies that enable our users to craft compelling content, build meaningful connections, and establish themselves as thought leaders in their industries.
        </p>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
          We strive to foster a community where professionals can learn, grow, and collaborate, ultimately unlocking their full potential on LinkedIn. Our success is measured by the success of our users in achieving their professional aspirations.
        </p>
      </section>
    </>
  );
}

export default OurMission;
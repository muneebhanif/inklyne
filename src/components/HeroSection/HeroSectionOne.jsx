import "./Hero.css"; // Assuming this file contains any necessary base styles
import React from "react";
import { motion } from "framer-motion";
import bgg from "../../img/bgg.png";
import mobileBgg from "../../img/mb.jpg";

export function HeroSectionOne() {
  return (
    // The main container sets the height and positions child elements
    <div className="relative flex items-center justify-center overflow-hidden min-h-[70vh] md:min-h-[60vh] bg-gray-900">

      {/* Mobile background image (visible below 'md' breakpoint) */}
      <div
        className="md:hidden absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${mobileBgg.src || mobileBgg})` }}
      />
      
      {/* Desktop background image (visible at 'md' breakpoint and above) */}
      <div
        className="hidden md:block absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgg.src || bgg})` }}
      />

      {/* Dark blue-gray overlay with opacity */}
      <div className="absolute inset-0 z-10 bg-[#2C3E50]/60"></div>

      {/* All content is in a container with a higher z-index */}
      <div className="relative z-20 px-4 py-12 md:py-16 w-full max-w-7xl text-center">
        
        <h1 className="mx-auto max-w-4xl font-bold text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          {"Show up smart on LinkedIn without writing a word."
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(8px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.08, // Slightly faster delay for a snappier feel
                  ease: [0.2, 0.65, 0.3, 0.9], // A smoother ease curve
                }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          // Improved line height for readability on mobile
          className="mx-auto mt-4 max-w-2xl text-base text-gray-200 sm:text-lg leading-relaxed"
        >
          Inklyne.ai helps you create professional LinkedIn content with AI-powered insights, saving you time while building your thought leadership.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            className="w-full sm:w-auto transform rounded-lg bg-[#2C3E50] px-8 py-3 font-semibold text-white transition-transform duration-300 hover:-translate-y-1 hover:bg-[#34495E] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2C3E50]"
          >
            Get Started Free
          </button>
          <button
             className="w-full sm:w-auto transform rounded-lg border-2 border-gray-300 bg-transparent px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-white hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2C3E50]"
          >
            See How It Works
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSectionOne;
import "./Hero.css";
import React from "react";
import { motion } from "framer-motion";
import bgg from "../../img/bgg.png";
import mobileBgg from "../../img/mb.jpg"; // Import your mobile background image

export function HeroSectionOne() {
  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-[60vh] md:min-h-[50vh] bg-gray-100"
      style={{
        backgroundImage: `url(${bgg.src || bgg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Mobile background image (hidden on desktop) */}
      <div 
        className="md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${mobileBgg.src || mobileBgg})`,
          
        }}
      ></div>
      
      {/* Desktop background image (hidden on mobile) */}
      <div 
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgg.src || bgg})`,
        }}
      ></div>

      {/* Dark blue-gray overlay with opacity */}
      <div className="absolute inset-0 bg-[#2C3E50]/40"></div>

      <div className="relative z-10 px-4 py-8 md:py-16 w-full max-w-7xl">
        <h1
          className="mx-auto max-w-4xl text-center text-xl font-bold text-white sm:text-2xl md:text-3xl lg:text-5xl"
        >
          {"Show up smart on LinkedIn without writing a word."
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-1 inline-block md:mr-2"
              >
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="mx-auto max-w-xl py-3 text-center text-base font-normal text-gray-200 sm:text-lg md:py-4"
        >
          Inklyne.ai helps you create professional LinkedIn content with AI-powered insights, saving you time while building your thought leadership.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <button
            className="w-full max-w-[200px] transform rounded-lg bg-[#2C3E50] px-4 py-2.5 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34495E] hover:shadow-lg sm:max-w-[180px] sm:px-6 sm:py-3"
          >
            Get Started Free
          </button>
          <button
            className="w-full max-w-[200px] transform rounded-lg border border-[#2C3E50] bg-transparent px-4 py-2.5 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2C3E50]/20 hover:border-[#34495E] sm:max-w-[180px] sm:px-6 sm:py-3"
          >
            See How It Works
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSectionOne;
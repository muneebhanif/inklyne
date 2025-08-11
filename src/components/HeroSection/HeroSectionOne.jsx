"use client";

import "./Hero.css";
import React from "react";
import { motion } from "framer-motion";

// Import the image file
import bgg from "../../img/bgg.png";

export function HeroSectionOne() {
  return (
    // Make the outer div full-width and remove the max-width and margin classes
    <div
      className="relative flex flex-col items-center justify-center min-h-screen" // Use min-h-screen to ensure it takes up the full viewport height
      style={{
        backgroundImage: `url(${bgg.src || bgg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
      {/* Add a semi-transparent overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Adjust the content container and text colors */}
      <div className="relative z-10 px-4 py-10 md:py-20 w-full max-w-7xl">
        <h1 className="mx-auto max-w-4xl text-center text-2xl font-bold text-white md:text-4xl lg:text-7xl">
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
                className="mr-2 inline-block">
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="mx-auto max-w-xl py-4 text-center text-lg font-normal text-gray-200">
          With AI, you can launch your website in hours, not days. Try our best in class, state of the art, cutting edge AI tools to get your website up.
        </motion.p>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button className="w-60 transform rounded-lg bg-[#0077B5] px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#005885]">
            Explore Now
          </button>
          <button className="w-60 transform rounded-lg border border-[#0077B5] bg-white px-6 py-2 font-medium text-[#0077B5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100">
            Contact Support
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSectionOne;
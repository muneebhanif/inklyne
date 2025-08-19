"use client";

import "./Hero.css";
import React from "react";
import { motion } from "framer-motion";
import bgg from "../../img/bgg.png";

export function HeroSectionOne() {
  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen"
      style={{
        backgroundImage: `url(${bgg.src || bgg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
      {/* Dark blue-gray overlay with opacity */}
      <div className="absolute inset-0 bg-[#2C3E50]/30"></div>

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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="mx-auto max-w-xl py-4 text-center text-lg font-normal text-gray-200">
          Inklyne.ai helps you create professional LinkedIn content with AI-powered insights, saving you time while building your thought leadership.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button className="w-60 transform rounded-lg bg-[#2C3E50] px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34495E] hover:shadow-lg">
            Get Started Free
          </button>
          <button className="w-60 transform rounded-lg border border-[#2C3E50] bg-transparent px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2C3E50]/20 hover:border-[#34495E]">
            See How It Works
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSectionOne;
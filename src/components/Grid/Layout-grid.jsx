"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const LayoutGrid = ({ cards }) => {
  return (
    <div className="w-full h-full p-10 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "relative")}>
          <motion.div
            className={cn(
              card.className,
              "relative overflow-hidden rounded-xl h-full w-full"
            )}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30 z-10" />
            
            {/* Image */}
            <ImageComponent card={card} />
            
            {/* Always visible content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
              {card.content}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};

const ImageComponent = ({ card }) => {
  return (
    <motion.img
      src={card.thumbnail}
      height="500"
      width="500"
      className="object-cover object-center absolute inset-0 h-full w-full"
      alt="thumbnail"
    />
  );
};

const SelectedCard = ({
  selected
}) => {
  return (
    <div
      className="bg-transparent h-full w-full flex flex-col justify-end rounded-lg shadow-2xl relative z-[60]">
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 0.6,
        }}
        className="absolute inset-0 h-full w-full bg-black opacity-60 z-10" />
      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{
          opacity: 0,
          y: 100,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: 100,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className="relative px-8 pb-4 z-[70]">
        {selected?.content}
      </motion.div>
    </div>
  );
};

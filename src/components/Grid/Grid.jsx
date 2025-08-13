"use client";
import React from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Mic2, TrendingUp, Clock } from "lucide-react";

export function FeaturesGrid() {
  return (
    <section className="w-full py-20" style={{ backgroundColor: '#F4F8FC' }}>
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-center mb-4 text-gray-900">
          What You Get
        </h2>
        <p className="text-xl text-center mb-12 text-gray-600">
          Everything you need to build your thought leadership
        </p>
        
        <div className="w-full">
          <LayoutGrid cards={cards} />
        </div>
      </div>
    </section>
  );
}

const LayoutGrid = ({ cards }) => {
  return (
    <div className="w-full p-4 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "relative h-64 md:h-80")}>
          <motion.div
            className="relative overflow-hidden rounded-xl h-full w-full"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 z-10" />
            
            {/* Image */}
            <img
              src={card.thumbnail}
              className="object-cover object-center absolute inset-0 h-full w-full"
              alt={card.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x300?text=Image+Not+Found';
              }}
            />
            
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

// Utility function
const cn = (...classes) => classes.filter(Boolean).join(' ');

// Card components with consistent white text
const ConsistentContent = () => {
  return (
    <div>
      <div className="flex items-center mb-2">
        <CalendarCheck className="h-6 w-6 text-white mr-2" />
        <p className="font-bold text-2xl text-white">Consistent Content</p>
      </div>
      <p className="text-white/90">
        Never miss a week of posting again
      </p>
    </div>
  );
};

const PersonalizedTone = () => {
  return (
    <div>
      <div className="flex items-center mb-2">
        <Mic2 className="h-6 w-6 text-white mr-2" />
        <p className="font-bold text-2xl text-white">Personalized Tone</p>
      </div>
      <p className="text-white/90">
        Posts that sound authentically like you
      </p>
    </div>
  );
};

const TrendBasedTopics = () => {
  return (
    <div>
      <div className="flex items-center mb-2">
        <TrendingUp className="h-6 w-6 text-white mr-2" />
        <p className="font-bold text-2xl text-white">Trend-Based Topics</p>
      </div>
      <p className="text-white/90">
        Stay relevant with industry insights
      </p>
    </div>
  );
};

const SavesYouTime = () => {
  return (
    <div>
      <div className="flex items-center mb-2">
        <Clock className="h-6 w-6 text-white mr-2" />
        <p className="font-bold text-2xl text-white">Saves You Time</p>
      </div>
      <p className="text-white/90">
        Hours of content creation automated
      </p>
    </div>
  );
};

// Card data with fixed image URLs
const cards = [
  {
    id: 1,
    content: <ConsistentContent />,
    className: "md:col-span-2",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
    title: "Consistent Content"
  },
  {
    id: 2,
    content: <PersonalizedTone />,
    className: "col-span-1",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
    title: "Personalized Tone"
  },
  {
    id: 3,
    content: <TrendBasedTopics />,
    className: "col-span-1",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
    title: "Trend-Based Topics"
  },
  {
    id: 4,
    content: <SavesYouTime />,
    className: "md:col-span-2",
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
    title: "Saves You Time"
  },
];

export default FeaturesGrid;
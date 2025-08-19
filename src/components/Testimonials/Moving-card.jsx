"use client";
import React from "react";
import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { testimonials } from "./Move-data";

export const InfiniteTestimonials = () => {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const addAnimation = () => {
      if (containerRef.current && scrollerRef.current) {
        const scrollerContent = Array.from(scrollerRef.current.children);

        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true);
          if (scrollerRef.current) {
            scrollerRef.current.appendChild(duplicatedItem);
          }
        });

        setStart(true);
      }
    };

    addAnimation();
  }, []);

  return (
    <section className="w-full py-16  bg-[#EDF0F1]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Loved by Professionals
          </h2>
          <p className="text-xl text-gray-600">
            See what our users are saying
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative z-20 max-w-7xl mx-auto overflow-hidden"
        >
          <ul
            ref={scrollerRef}
            className="flex w-max min-w-full shrink-0 flex-nowrap gap-8 animate-scroll"
          >
            {[...testimonials, ...testimonials].map((item, index) => (
              <li
                className="w-[350px] max-w-full shrink-0 bg-white p-8 rounded-xl shadow-sm"
                key={`${item.name}-${index}`}
              >
                <div className="flex mb-4">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-gray-600 text-sm">{item.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scroll {
          to {
            transform: translateX(calc(-50% - 1rem));
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default InfiniteTestimonials;
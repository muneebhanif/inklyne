import React from "react";
import { HoverEffect } from "./Cards";
import { Lightbulb, Brain, CheckCircle, Send } from "lucide-react";

export default function CardHoverEffectDemo() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 bg-white">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
          How Inklyne Works
        </h2>
        <p className="mt-2 text-lg text-gray-600">
          Simple steps to thought leadership
        </p>
      </div>
      <HoverEffect items={inklyneSteps} />
    </div>
  );
}

export const inklyneSteps = [
  {
    icon: Lightbulb,
    title: "Input",
    description: "Answer questions about your role and interests.",
    link: "#",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Our AI learns your tone and tracks industry trends.",
    link: "#",
  },
  {
    icon: CheckCircle,
    title: "Drafts",
    description: "Get 2-5 LinkedIn-ready posts weekly.",
    link: "#",
  },
  {
    icon: Send,
    title: "You Post",
    description: "Review, edit, and publish (or we can auto-post).",
    link: "#",
  },
];

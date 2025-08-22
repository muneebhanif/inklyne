import React from "react";
import { HoverEffect } from "./Cards";
import { Lightbulb, Brain, CheckCircle, Send, Target, Star, TrendingUp, Award } from "lucide-react";

export default function CardHoverEffectDemo() {
  return (
    <div className="px-0 sm:px-6 lg:px-8 py-16 md:py-20 bg-[#DAE1E3]">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
          How Inklyne Works
        </h2>
        <p className="mt-2 text-lg text-gray-600">
          You're already experienced—we make you look like the expert you are. Inklyne positions you at the center of industry conversations.
        </p>
      </div>
      
      {/* Detailed How It Works Section */}
      <section className="py-12 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl mb-16 transition-all duration-300 hover:shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-6 lg:px-8">
          <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl p-6 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">We Combine Your:</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <Star className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-800">Background</span>
                  <p className="text-gray-600 text-sm">Your role, experience, and accomplishments.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <Star className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-800">Voice</span>
                  <p className="text-gray-600 text-sm">Your tone, style, and strengths.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <Star className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-800">Interests</span>
                  <p className="text-gray-600 text-sm">What you want to be known for.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl p-6 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">With:</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-800">Live Trend Analysis</span>
                  <p className="text-gray-600 text-sm">From platforms like Google News, Hacker News, Reddit, and Substack.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-800">Relevant Topics</span>
                  <p className="text-gray-600 text-sm">What recruiters, executives, and peers actually care about.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-800">Timely Insights</span>
                  <p className="text-gray-600 text-sm">What's driving your industry forward.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 text-center mt-8 mb-4">The Result?</h3>
        <ul className="max-w-3xl mx-auto space-y-4">
          <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
            <Award className="w-6 h-6 text-green-600 flex-shrink-0" />
            <p className="text-gray-600">LinkedIn posts that sound like you—but ahead of your peers.</p>
          </li>
          <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
            <Award className="w-6 h-6 text-green-600 flex-shrink-0" />
            <p className="text-gray-600">Content that gets seen by the right people—recruiters, decision-makers, your future team.</p>
          </li>
          <li className="flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
            <Award className="w-6 h-6 text-green-600 flex-shrink-0" />
            <p className="text-gray-600">Posts that make people say: "How are they always on top of things?"</p>
          </li>
        </ul>
      </section>

      {/* Step-by-step process */}
      <div className="text-center mb-10">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Simple Steps to Thought Leadership</h3>
        <p className="text-lg text-gray-600">
          Our streamlined process makes it easy to build your professional presence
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
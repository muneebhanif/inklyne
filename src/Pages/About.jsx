import React from 'react';
import { Brain, Target, TrendingUp, Users, Star, Award } from 'lucide-react';
import bgo from '../img/works.jpg';

const AboutPage = () => {
  return (
    <div className="bg-gray-100 font-sans min-h-screen">
      {/* Hero Section with Parallax-like effect */}
      <div
        className="relative bg-cover bg-center h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${bgo})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 bg-blue-900/30 backdrop-blur-sm"></div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-500 ease-in-out">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4 drop-shadow-lg animate-fade-in">
            About Inklyne.ai
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl lg:text-2xl text-white font-medium drop-shadow-md animate-fade-in delay-200">
            We Help Professionals Speak Without Writing a Word
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Intro Section with Glassmorphism */}
        <section className="mb-16 text-center bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl py-12 px-6 sm:px-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-3">
            <Brain className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            Our Purpose
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            At Inklyne.ai, we believe your ideas deserve to be heard—not hidden behind blank screens, writer’s block, or content anxiety.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            We built Inklyne so that professionals like you—thinkers, leaders, builders, and doers—can consistently share value-driven content on LinkedIn without spending hours crafting every post.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
            Whether you’re a job seeker, executive, founder, or just someone who wants to be more visible and valuable in your industry, Inklyne helps you show up with the power of AI and a deep understanding of professional storytelling, turning your experience into influence.
          </p>
        </section>

        {/* How We Work Section with Glassmorphism Cards */}
        <section className="py-12 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl mb-16 transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8 flex items-center justify-center gap-3">
            <Target className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            How We Work
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 text-center mb-8 leading-relaxed">
            You're already experienced—we make you look like the expert you are. Inklyne positions you at the center of industry conversations.
          </p>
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
              <p className="text-gray-600">Posts that make people say: “How are they always on top of things?”</p>
            </li>
          </ul>
        </section>

        {/* Our Mission Section with Glassmorphism */}
        <section className="mb-16 text-center bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl py-12 px-6 sm:px-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-3">
            <Target className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            Our Mission
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            We believe every professional deserves strategic insights. Our mission is to empower individuals and businesses to enhance their LinkedIn presence and achieve their career and business goals.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            Inklyne.ai is dedicated to providing expert advice, practical tools, and data-driven strategies that enable our users to craft compelling content, build meaningful connections, and establish themselves as thought leaders in their industries.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
            We strive to foster a community where professionals can learn, grow, and collaborate, ultimately unlocking their full potential on LinkedIn. Our success is measured by the success of our users in achieving their professional aspirations.
          </p>
        </section>

        {/* The Problem We Solve Section with Glassmorphism Cards */}
        <section className="py-12 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl mb-16 transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8 flex items-center justify-center gap-3">
            <TrendingUp className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            The Problem We Solve
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl shadow-md p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="text-blue-700 text-4xl font-bold mb-2">85%</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Professionals Struggle Post Creation</h3>
              <p className="text-gray-600 text-sm">Finding the right words and strategies can be challenging.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl shadow-md p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="text-green-700 text-4xl font-bold mb-2">3hrs</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Weekly Time Investment on Content</h3>
              <p className="text-gray-600 text-sm">Professionals spend significant time crafting LinkedIn content.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl shadow-md p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="text-orange-700 text-4xl font-bold mb-2">40%</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Underutilized Networking Potential</h3>
              <p className="text-gray-600 text-sm">Many professionals miss opportunities for meaningful engagement.</p>
            </div>
          </div>
        </section>

        {/* The Founding Story Section with Glassmorphism */}
        <section className="mb-16 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl py-12 px-6 sm:px-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8 flex items-center justify-center gap-3">
            <Star className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            The Founding Story
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            Inklyne.ai started with a simple observation: talented professionals often struggle to articulate their expertise and connect with their audience on LinkedIn effectively. Founded by a team passionate about personal branding and the power of online communication, Inklyne.ai was born out of a desire to democratize access to proven content strategies and insights.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            Our journey began with countless hours of research, analyzing successful LinkedIn profiles and posts, and identifying the patterns and principles that drive engagement and impact. We realized that while many possess valuable knowledge and experience, translating that into compelling LinkedIn content requires a specific skillset and strategic approach.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-4 leading-relaxed">
            The initial idea was to create a platform that not only provides actionable advice but also empowers users with tools and frameworks to streamline their content creation process. We envisioned a solution that bridges the gap between having expertise and effectively communicating it on LinkedIn.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
            Today, Inklyne.ai represents the culmination of that vision. We are committed to continuously evolving our platform and resources to meet the ever-changing needs of professionals seeking to elevate their presence and impact on LinkedIn.
          </p>
        </section>

        {/* Meet the Team Section with Interactive Glassmorphism Cards */}
        <section className="py-12 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl mb-16 transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8 flex items-center justify-center gap-3">
            <Users className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            Meet the Team
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 text-center mb-8 leading-relaxed">
            Driven by professionals and passionate about the power of building meaningful online presence.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl shadow-md p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:rotate-2">
              <div className="w-24 h-24 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-2xl font-semibold mb-4 transition-transform duration-300 hover:scale-110">
                SC
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Sarah Chen</h3>
              <p className="text-gray-600 text-sm mb-4">Co-Founder & CEO</p>
              <p className="text-gray-600 text-sm">
                A visionary leader passionate about empowering professionals through strategic communication.
              </p>
            </div>
            <div className="bg-white/30 backdrop-blur-md border border-white/30 rounded-xl shadow-md p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:rotate-2">
              <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center text-green-700 text-2xl font-semibold mb-4 transition-transform duration-300 hover:scale-110">
                MR
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Michael Rodriguez</h3>
              <p className="text-gray-600 text-sm mb-4">Head of Product & Tech</p>
              <p className="text-gray-600 text-sm">
                Focused on building innovative and user-friendly solutions to enhance your LinkedIn strategy.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values Section with Glassmorphism Cards */}
        <section className="mb-16 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl py-12 px-6 sm:px-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8 flex items-center justify-center gap-3">
            <Award className="w-8 h-8 text-blue-700 transition-transform duration-300 hover:rotate-12" />
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="text-center transition-transform duration-300 hover:translate-y-[-5px]">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Authenticity First</h3>
              <p className="text-gray-600 text-sm">We believe in genuine connection and true self-expression.</p>
            </div>
            <div className="text-center transition-transform duration-300 hover:translate-y-[-5px]">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">User's Success</h3>
              <p className="text-gray-600 text-sm">Your goals are our priority; we are dedicated to helping you achieve them.</p>
            </div>
            <div className="text-center transition-transform duration-300 hover:translate-y-[-5px]">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Quality Over Quantity</h3>
              <p className="text-gray-600 text-sm">We focus on delivering valuable insights and effective strategies.</p>
            </div>
          </div>
        </section>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
import React from 'react';
import Works from '../img/bgg.png';

const AboutPage = () => {
  return (
    <div className="bg-white font-sans">
      {/* About Inklyne Section with Background Image */}
      <div
        className="py-24 md:py-32 bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${Works})`,
        }}
      >
        {/* Semi-transparent blue overlay */}
        <div className="absolute inset-0 bg-blue-900/30"></div>

        {/* White transparent container */}
        <div className="absolute inset-0 bg-white bg-opacity-70"></div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center mt-[60px]">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4 mt-1.5">
            About Inklyne.ai
          </h1>
          <p className="max-w-xl mx-auto text-lg text-gray-700">
            Improving professional presence through strategic insights.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Our Mission Section */}
        <section className="mb-16 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Our Mission</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-4">
            We believe every professional deserves strategic insights. Our mission is to
            empower individuals and businesses to enhance their LinkedIn presence and achieve
            their career and business goals.
          </p>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-4">
            Inklyne.ai is dedicated to providing expert advice, practical tools, and
            data-driven strategies that enable our users to craft compelling content, build
            meaningful connections, and establish themselves as thought leaders in their
            industries.
          </p>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            We strive to foster a community where professionals can learn, grow, and
            collaborate, ultimately unlocking their full potential on LinkedIn. Our success
            is measured by the success of our users in achieving their professional
            aspirations.
          </p>
        </section>

        {/* The Problem We Solve Section */}
        <section className="py-12 bg-gray-50 rounded-lg mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
            The Problem We Solve
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-md shadow-md p-6 text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">85%</div>
              <h3 className="text-md font-semibold text-gray-700 mb-2">
                Professionals Struggle Post Creation
              </h3>
              <p className="text-sm text-gray-600">
                Finding the right words and strategies can be challenging.
              </p>
            </div>
            <div className="bg-white rounded-md shadow-md p-6 text-center">
              <div className="text-green-500 text-4xl font-bold mb-2">3hrs</div>
              <h3 className="text-md font-semibold text-gray-700 mb-2">
                Weekly Time Investment on Content
              </h3>
              <p className="text-sm text-gray-600">
                Professionals spend significant time crafting LinkedIn content.
              </p>
            </div>
            <div className="bg-white rounded-md shadow-md p-6 text-center">
              <div className="text-orange-500 text-4xl font-bold mb-2">40%</div>
              <h3 className="text-md font-semibold text-gray-700 mb-2">
                Underutilized Networking Potential
              </h3>
              <p className="text-sm text-gray-600">
                Many professionals miss opportunities for meaningful engagement.
              </p>
            </div>
          </div>
        </section>

        {/* The Founding Story Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
            The Founding Story
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-4">
            Inklyne.ai started with a simple observation: talented professionals often
            struggle to articulate their expertise and connect with their audience on
            LinkedIn effectively. Founded by a team passionate about personal branding and
            the power of online communication, Inklyne.ai was born out of a desire to
            democratize access to proven content strategies and insights.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-4">
            Our journey began with countless hours of research, analyzing successful
            LinkedIn profiles and posts, and identifying the patterns and principles that
            drive engagement and impact. We realized that while many possess valuable
            knowledge and experience, translating that into compelling LinkedIn content
            requires a specific skillset and strategic approach.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-4">
            The initial idea was to create a platform that not only provides actionable
            advice but also empowers users with tools and frameworks to streamline their
            content creation process. We envisioned a solution that bridges the gap
            between having expertise and effectively communicating it on LinkedIn.
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Today, Inklyne.ai represents the culmination of that vision. We are committed
            to continuously evolving our platform and resources to meet the ever-changing
            needs of professionals seeking to elevate their presence and impact on
            LinkedIn.
          </p>
        </section>

        {/* Meet the Team Section */}
        <section className="py-12 bg-gray-50 rounded-lg mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
            Meet the Team
          </h2>
          <p className="max-w-xl mx-auto text-lg text-gray-600 text-center mb-8">
            Driven by professionals and passionate about the power of building meaningful
            online presence.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-md shadow-md p-6 text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-2xl font-semibold mb-4">
                SC
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Sarah Chen</h3>
              <p className="text-sm text-gray-600 mb-4">Co-Founder & CEO</p>
              <p className="text-sm text-gray-600">
                A visionary leader passionate about empowering professionals through
                strategic communication.
              </p>
            </div>
            <div className="bg-white rounded-md shadow-md p-6 text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center text-green-500 text-2xl font-semibold mb-4">
                MR
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Michael Rodriguez</h3>
              <p className="text-sm text-gray-600 mb-4">Head of Product & Tech</p>
              <p className="text-sm text-gray-600">
                Focused on building innovative and user-friendly solutions to enhance your
                LinkedIn strategy.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Authenticity First</h3>
              <p className="text-sm text-gray-600">
                We believe in genuine connection and true self-expression.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">User's Success</h3>
              <p className="text-sm text-gray-600">
                Your goals are our priority; we are dedicated to helping you achieve them.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Quality Over Quantity</h3>
              <p className="text-sm text-gray-600">
                We focus on delivering valuable insights and effective strategies.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Ready to Join Our Mission Section */}
      <div className="bg-blue-700 py-12 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
            Ready To Join Our Mission?
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-blue-100 mb-6">
            Join thousands of professionals who are transforming their LinkedIn presence
            with Inklyne.ai. Start your free trial today!
          </p>
          <button className="bg-white text-blue-700 font-semibold py-3 px-6 rounded-md hover:bg-blue-50 transition-colors">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

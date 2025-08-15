import React from "react";
import heroBg from "../img/bgg.png"; // Replace with your bg image

const ContactPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center text-center py-20"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${heroBg})`,
        }}
      >
        <h1 className="text-4xl font-bold text-gray-900">Get in Touch</h1>
        <p className="mt-2 text-lg text-gray-600">
          We're here to help you build your thought leadership
        </p>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="md:col-span-2 bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Send us a message
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Have a question about Inklyne? We'd love to hear from you.
          </p>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="w-full border border-gray-300 rounded-md p-2"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-md p-2"
            />
            <input
              type="text"
              placeholder="Company (Optional)"
              className="w-full border border-gray-300 rounded-md p-2"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-300 rounded-md p-2"
            />
            <textarea
              placeholder="Message"
              rows="5"
              className="w-full border border-gray-300 rounded-md p-2"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Other ways to reach us */}
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900">Email Support</h3>
            <p className="text-sm text-gray-600">
              For general questions and support
            </p>
            <p className="text-blue-600 text-sm mt-1">support@inklyne.ai</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900">Live Chat</h3>
            <p className="text-sm text-gray-600">
              Get instant help with our live chat
            </p>
            <p className="text-sm text-gray-500">Available Mon-Fri, 9am–6pm PST</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900">Book a Demo</h3>
            <p className="text-sm text-gray-600">
              See Inklyne in action with a personalized demo
            </p>
            <button className="mt-2 bg-gray-100 px-3 py-1 rounded hover:bg-gray-200 text-sm">
              Schedule Demo
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900">Looking for quick answers?</h3>
            <p className="text-sm text-gray-600">
              Check out our FAQ section for answers to common questions about
              pricing, features, and getting started.
            </p>
            <button className="mt-2 bg-gray-100 px-3 py-1 rounded hover:bg-gray-200 text-sm">
              View FAQ
            </button>
          </div>
        </div>
      </div>

      {/* Response Times */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 text-center gap-8">
          <div>
            <p className="text-2xl font-bold text-gray-900">&lt; 2hrs</p>
            <p className="text-sm text-gray-600">Email Support</p>
            <p className="text-xs text-gray-500">During business hours</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">&lt; 30min</p>
            <p className="text-sm text-gray-600">Live Chat</p>
            <p className="text-xs text-gray-500">When available</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">Same Day</p>
            <p className="text-sm text-gray-600">Demo Requests</p>
            <p className="text-xs text-gray-500">Usually within hours</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

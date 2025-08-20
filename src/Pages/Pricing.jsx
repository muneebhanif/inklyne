import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import worksImage from '../img/works.jpg';

// Icons
const CheckIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const XIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
const ChevronDownIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// Pricing Card (matches screenshot style)
const PricingCard = ({ plan, price, description, features, mostPopular, link }) => {
  return (
    <div
      className={`relative border-0 rounded-xl p-8 flex flex-col transition-all duration-300 bg-white shadow-lg hover:shadow-xl ${
        mostPopular ? 'ring-2 ring-blue-500 transform hover:scale-105' : ''
      }`}
    >
      {mostPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1.5 text-sm rounded-full font-semibold shadow-md">
          Most Popular
        </div>
      )}

      <h3 className="text-xl font-semibold text-gray-800">{plan}</h3>

      <p className="mt-4 text-4xl font-bold text-gray-900">
        ${price}
        <span className="text-lg font-medium text-gray-500">/month</span>
      </p>

      <p className="mt-2 text-sm text-gray-600">{description}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 block w-full py-3 rounded-lg text-sm font-semibold text-center transition-all duration-300 ${
          mostPopular
            ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-md hover:shadow-lg'
            : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 hover:shadow-md'
        }`}
      >
        Start Free Trial
      </a>

      <ul className="mt-8 space-y-4 text-sm flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            {feature.included ? (
              <CheckIcon className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
            ) : (
              <XIcon className="w-5 h-5 text-gray-300 mr-3 mt-0.5 flex-shrink-0" />
            )}
            <span
              className={`${
                feature.included ? 'text-gray-700' : 'text-gray-400 line-through'
              }`}
            >
              {feature.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// FAQ
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-b-0 py-6">
      <button
        className="w-full flex justify-between items-center text-left group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
          {question}
        </span>
        <ChevronDownIcon
          className={`w-5 h-5 text-gray-500 transform transition-transform group-hover:text-blue-600 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-lg">
          {answer}
        </div>
      )}
    </div>
  );
};

// Page
const PricingPage = () => {
  const pricingPlans = [
    {
      plan: 'Starter',
      price: 29,
      description: 'Perfect for individuals getting started',
      link: 'https://buy.stripe.com/test_cNi28k7OPdsW7kSgYS3Je01',
      features: [
        { name: '3 posts per week', included: true },
        { name: 'Trend-based content', included: true },
        { name: 'Manual downloads', included: true },
        { name: 'Basic tone training', included: true },
        { name: 'Email support', included: true },
        { name: 'Auto-posting', included: false },
        { name: 'Analytics dashboard', included: false },
        { name: 'Human editorial review', included: false },
        { name: 'Priority support', included: false },
      ],
      mostPopular: false,
    },
    {
      plan: 'Pro',
      price: 79,
      description: 'For professionals building their brand',
      link: 'https://buy.stripe.com/test_6oU5kw8ST74ygVs4c63Je02',
      features: [
        { name: '5 posts per week', included: true },
        { name: 'Advanced tone-tuning', included: true },
        { name: 'Approval dashboard', included: true },
        { name: 'Content calendar', included: true },
        { name: 'LinkedIn scheduling', included: true },
        { name: 'Performance analytics', included: true },
        { name: 'Priority email support', included: true },
        { name: 'Daily posts', included: false },
        { name: 'Human editorial review', included: false },
        { name: 'Custom integrations', included: false },
      ],
      mostPopular: true,
    },
    {
      plan: 'Executive',
      price: 149,
      description: 'For thought leaders and executives',
      link: 'https://buy.stripe.com/test_14A3cob119cGgVs23Y3Je03',
      features: [
        { name: 'Daily posts (7 per week)', included: true },
        { name: 'Auto-posting', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Human editorial review', included: true },
        { name: 'Custom tone training', included: true },
        { name: 'Priority phone support', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'Team collaboration', included: true },
      ],
      mostPopular: false,
    },
  ];

  const faqs = [
    {
      question: "What if I don't like the posts?",
      answer: 'You can review and approve every post before it goes live and request revisions anytime.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel your subscription anytime. It remains active until the billing cycle ends.',
    },
    { 
      question: 'Do you auto-post to LinkedIn?', 
      answer: 'Yes, with Pro and Executive plans.' 
    },
    {
      question: 'Will the posts really sound like me?',
      answer: 'We learn your style and tone to make content sound authentically yours.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes, all plans have a 7-day free trial with no credit card required.',
    },
  ];

  return (
    <>
      <Navbar />
      <div className="bg-[#DAE1E3] text-gray-800 min-h-screen">
        {/* Hero: bg image + blue 900/30 shade + 60vh */}
        <section
          className="relative h-[40vh] min-h-[50vh] flex items-center justify-center text-center text-white"
          style={{
           backgroundImage: `linear-gradient(rgba(128, 128, 128, 0.4), rgba(128, 128, 128, 0.6)), url(${worksImage})`,

            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-blue-900/30" />
          <div className="relative z-10 px-4">
            <div className="relative inline-block">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold relative z-10">
                Simple, Transparent Pricing
              </h1>
            </div>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-100">
              Choose the plan that fits your thought leadership goals
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
              {pricingPlans.map((plan, index) => (
                <PricingCard key={index} {...plan} />
              ))}
            </div>
            <p className="mt-12 text-gray-600 text-lg">
              All plans include a 7-day free trial • No credit card required
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 bg-white/50 rounded-2xl mx-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-16">
              Frequently Asked Questions
            </h2>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA: Ready to Transform Your LinkedIn Presence */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 shadow-lg">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Transform Your LinkedIn Presence?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of professionals who've already elevated their thought leadership
            </p>
            <div className="mt-8">
              <a
                href="#pricing"
                className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Start Your Free Trial Today
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PricingPage;
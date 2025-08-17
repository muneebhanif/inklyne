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
const PricingCard = ({ plan, price, description, features, mostPopular,link }) => {
  return (
    <div
      className={`relative border rounded-lg p-8 flex flex-col transition-all duration-300 bg-white ${
        mostPopular ? 'border-blue-500 shadow-lg' : 'border-gray-200 shadow'
      } hover:shadow-2xl`}
    >
      {mostPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-3 py-1 text-sm rounded-full font-semibold">
          Most Popular
        </div>
      )}

      <h3 className="text-lg font-semibold text-gray-800">{plan}</h3>

      <p className="mt-4 text-4xl font-bold text-gray-900">
        ${price}
        <span className="text-lg font-medium text-gray-500">/month</span>
      </p>

      <p className="mt-2 text-sm text-gray-600">{description}</p>

      <a
  href={link}
  target="_blank"
  rel="noopener noreferrer"
  className={`mt-6 block w-full py-2.5 rounded-md text-sm font-semibold text-center transition-colors ${
    mostPopular
      ? 'bg-blue-500 text-white hover:bg-blue-600'
      : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
  }`}
>
  Start Free Trial
</a>


      <ul className="mt-8 space-y-4 text-sm flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            {feature.included ? (
              <CheckIcon className="w-5 h-5 text-blue-500 mr-2 mt-0.5" />
            ) : (
              <XIcon className="w-5 h-5 text-gray-300 mr-2 mt-0.5" />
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
    <div className="border-b border-gray-200 py-4">
      <button
        className="w-full flex justify-between items-center text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-md font-medium text-gray-800">{question}</span>
        <ChevronDownIcon
          className={`w-5 h-5 text-gray-500 transform transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && <div className="mt-3 text-gray-600 text-sm">{answer}</div>}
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
      link: 'https://buy.stripe.com/test_cNi28k7OPdsW7kSgYS3Je01', // Stripe link for Starter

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
      link: 'https://buy.stripe.com/test_6oU5kw8ST74ygVs4c63Je02', // Stripe link for Pro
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
      link: 'https://buy.stripe.com/test_14A3cob119cGgVs23Y3Je03', // Stripe link for Executive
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
      answer:
        'You can review and approve every post before it goes live and request revisions anytime.',
    },
    {
      question: 'Can I cancel anytime?',
      answer:
        'Yes, you can cancel your subscription anytime. It remains active until the billing cycle ends.',
    },
    { question: 'Do you auto-post to LinkedIn?', answer: 'Yes, with Pro and Executive plans.' },
    {
      question: 'Will the posts really sound like me?',
      answer:
        'We learn your style and tone to make content sound authentically yours.',
    },
    {
      question: 'Is there a free trial?',
      answer:
        'Yes, all plans have a 7-day free trial with no credit card required.',
    },
  ];

  return (
    <>
      <Navbar />
      <div className="bg-white text-gray-800">
        {/* Hero: bg image + blue 900/30 shade + 60vh */}
        <section
          className="relative h-[60vh] flex items-center justify-center text-center text-white"
          style={{
            backgroundImage: `url(${worksImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-blue-900/30" />
          <div className="relative z-10">
            <div className="relative inline-block">
              <h1 className="text-4xl sm:text-5xl font-bold relative z-10">
                Simple, Transparent Pricing
              </h1>
            </div>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-100">
              Choose the plan that fits your thought leadership goals
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
              {pricingPlans.map((plan, index) => (
                <PricingCard key={index} {...plan} />
              ))}
            </div>
            <p className="mt-8 text-sm text-gray-500">
              All plans include a 7-day free trial • No credit card required
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-12">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA: Ready to Transform Your LinkedIn Presence */}
        <section className="bg-blue-700 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Ready to Transform Your LinkedIn Presence?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto">
              Join hundreds of professionals who've already elevated their thought leadership
            </p>
            <div className="mt-8">
              <a
                href="#"
                className="bg-white text-blue-700 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors"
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
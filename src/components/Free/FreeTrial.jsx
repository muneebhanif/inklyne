import React from 'react';

export const FreeTrialSection = () => {
  return (
    <section className="w-full py-9 mb-7 bg-[#304457]">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
      Try Inklyne Free Today
    </h2>
    <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
      Join hundreds of professionals building their thought leadership with AI
    </p>
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <a
        href="#"
        className="bg-white hover:bg-gray-100 text-[#00579E] font-medium py-3 px-8 rounded-lg transition-colors duration-200"
      >
        Start Your Free Trial →
      </a>
    </div>
    <p className="text-gray-200 text-sm mt-4">
      No credit card required • 7-day free trial
    </p>
  </div>
</section>
  );
};

export default FreeTrialSection;
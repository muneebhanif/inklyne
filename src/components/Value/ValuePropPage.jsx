import React from 'react';
import { Clock, DollarSign, Lightbulb, Rocket, CheckCircle, Star } from 'lucide-react';

const ValuePropPage = () => {
  return (
    <div className="bg-[#A6ACB1] font-sans">
      {/* Header Section - Full width */}
      <div className="relative bg-gradient-to-r from-[#2C3E50] to-[#34495E] py-20 text-center w-full">
        <div className="px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg">
            Save Time. Save Money.
          </h1>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-200 leading-relaxed">
            With Inklyne.ai, you don't just get better content — you get back hours of your week and real dollars in your pocket.
          </p>
        </div>
      </div>

      {/* Main Content - Full width sections */}
      <div className="w-full">
        {/* What You Save Section */}
        <section className="w-full bg-[#A6ACB1] py-16 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12 flex items-center justify-center gap-3">
              <Clock className="w-8 h-8 text-[#2C3E50]" />
              What You Save
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                <Clock className="w-10 h-10 text-[#2C3E50] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Writing LinkedIn Posts Manually</h3>
                <p className="text-gray-600 text-sm">Save <span className="font-bold text-[#2C3E50]">2 hours/week</span></p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                <Lightbulb className="w-10 h-10 text-[#2C3E50] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Researching Trends & Content Ideas</h3>
                <p className="text-gray-600 text-sm">Save <span className="font-bold text-[#2C3E50]">2.5 hours/week</span></p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                <DollarSign className="w-10 h-10 text-[#2C3E50] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Paying for Basic AI Writing Tools</h3>
                <p className="text-gray-600 text-sm">Save <span className="font-bold text-[#2C3E50]">$20/month</span></p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                <Lightbulb className="w-10 h-10 text-[#2C3E50] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Creative Brainstorming Fatigue</h3>
                <p className="text-gray-600 text-sm">Save <span className="font-bold text-[#2C3E50]">Countless mental energy</span></p>
              </div>
            </div>
            <p className="max-w-3xl mx-auto text-lg text-gray-800 text-center mt-12 leading-relaxed">
              That's over <span className="font-bold text-[#2C3E50]">4.5 hours every week</span> — time you can spend growing your brand, focusing on your career, or just… not stressing about what to post.
            </p>
          </div>
        </section>

        {/* Built by Humans, Powered by AI Section */}
        <section className="w-full bg-[#BDC3C7] py-16 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12 flex items-center justify-center gap-3">
              <Rocket className="w-8 h-8 text-[#2C3E50]" />
              Built by Humans, Powered by AI
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-800 text-center mb-12 leading-relaxed">
              Inklyne.ai is a partner in your career visibility. Our system brings together:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-[#2C3E50] flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-800 text-lg">The nuance of your story</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-[#2C3E50] flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-800 text-lg">The power of generative AI</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-[#2C3E50] flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-800 text-lg">The pulse of real-time trends</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-[#2C3E50] flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-800 text-lg">The insight of professional content strategy</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">The Result?</h3>
                  <p className="text-xl text-gray-800 leading-relaxed">
                    Posts that sound like you — only <span className="font-bold text-[#2C3E50]">sharper, smarter, and more strategic</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ready to Show Up Smarter Section */}
        <section className="w-full bg-[#A6ACB1] py-16 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 flex items-center justify-center gap-3">
              <Star className="w-8 h-8 text-[#2C3E50]" />
              Ready to Show Up Smarter?
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-800 mb-12 leading-relaxed">
              It's time to stop overthinking LinkedIn and start owning your presence. Join hundreds of professionals already using Inklyne to become more:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CheckCircle className="w-12 h-12 text-[#2C3E50] mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-800">Credible</h3>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CheckCircle className="w-12 h-12 text-[#2C3E50] mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-800">Visible</h3>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CheckCircle className="w-12 h-12 text-[#2C3E50] mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-800">In-demand</h3>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ValuePropPage;
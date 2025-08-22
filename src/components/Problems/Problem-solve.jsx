
import React from 'react';
import { TrendingUp } from 'lucide-react';

function ProblemSolve() {
  return (
    <>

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
              <div className="text-green-700 text-4xl font-bold mb-2">4.5hrs</div>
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



        </>
      );
}

export default ProblemSolve;
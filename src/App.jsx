import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import HeroSectionOne from './components/HeroSection/HeroSectionOne';
import CardHoverEffectDemo from "./components/Cards/CardHoverEffectDemo";
import LayoutGridDemo from './components/Grid/Grid';
import ProfessionalsSection from './components/Hover/Hover-demo';
import InfiniteTestimonials from './components/Testimonials/Moving-card';
import FreeTrialSection from './components/Free/FreeTrial';
import Footer from './components/Footer/Footer';
import HowItWorks from './Pages/How-it-works';
import PricingPage from './Pages/Pricing';

function App() {
  return (
  
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-16"> {/* Spacer for fixed navbar */}
          <Routes>
            <Route path="/" element={
              <>
                <HeroSectionOne />
                <CardHoverEffectDemo />
                <LayoutGridDemo />
                <ProfessionalsSection />
                <InfiniteTestimonials />
                <FreeTrialSection />
                <Footer />
              </>
            } />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/pricing" element={<PricingPage />} />
          </Routes>
        </div>
      </div>
    
  );
}

export default App;
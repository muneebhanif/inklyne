import React from 'react';  // Add this line

import './App.css';

import Navbar from './components/Navbar/Navbar';
import HeroSectionOne from './components/HeroSection/HeroSectionOne';
import CardHoverEffectDemo from "./components/Cards/CardHoverEffectDemo";
import LayoutGridDemo from './components/Grid/Grid';
import ProfessionalsSection from './components/Hover/Hover-demo';
import InfiniteTestimonials from './components/Testimonials/Moving-card';
import FreeTrialSection from './components/Free/FreeTrial';
import Footer from './components/Footer/Footer';
function App() {
  return (
   <>
     <Navbar />
      <div className="pt-16">
        
      </div>
      <HeroSectionOne />
      <CardHoverEffectDemo />
      {/* Add other components or sections as needed */}
      <LayoutGridDemo/>
      <ProfessionalsSection/>
      <InfiniteTestimonials/>
      <FreeTrialSection/>
      <Footer/>

    </>
  );
}

export default App;
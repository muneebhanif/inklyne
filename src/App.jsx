import React from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import HeroSectionOne from './components/HeroSection/HeroSectionOne';
import CardHoverEffectDemo from "./components/Cards/CardHoverEffectDemo";
import LayoutGridDemo from './components/Grid/Grid';
import ProfessionalsSection from './components/Hover/Hover-demo';
import InfiniteTestimonials from './components/Testimonials/Moving-card';
import FreeTrialSection from './components/Free/FreeTrial';
import Footer from './components/Footer/Footer';
import { Routes, Route } from 'react-router-dom'; // Removed BrowserRouter import
import HowItWorks from './Pages/How-it-works';

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-16">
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
          
          
        </Routes>
      </div>
    </>
  );
}

export default App;
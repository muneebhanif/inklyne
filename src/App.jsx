import React from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import HeroSectionOne from './components/HeroSection/HeroSectionOne';
import CardHoverEffectDemo from "./components/Cards/CardHoverEffectDemo";
function App() {
  return (
    <>
     <Navbar />
      <div className="pt-16">
        
      </div>
      <HeroSectionOne />
      <CardHoverEffectDemo />
      {/* Add other components or sections as needed */}
      
    
    </>
  );
}

export default App;
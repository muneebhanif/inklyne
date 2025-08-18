import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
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
import Blogs from './Pages/Blogs';
import AboutPage from './Pages/About';
import ContactPage from './Pages/Contact';
import Login from './Pages/Login';
import AdminDashboard from './Pages/admin-dashboard';
import Blog from './Pages/blog';


function App() {
  return (
    
      <AuthProvider>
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
                </>
              } />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<Login />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/blog/:id" element={<Blog />} />
            </Routes>
          </div>
          <Footer />
        </div>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </AuthProvider>
      
    
  );
}

export default App;
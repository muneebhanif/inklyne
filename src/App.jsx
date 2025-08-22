import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar/Navbar';
import HeroSectionOne from './components/HeroSection/HeroSectionOne';
import CardHoverEffectDemo from "./components/Cards/CardHoverEffectDemo";
import ProfessionalsSection from './components/Hover/Hover-demo';
import InfiniteTestimonials from './components/Testimonials/Moving-card';
import FreeTrialSection from './components/Free/FreeTrial';
import Footer from './components/Footer/Footer';
import HowItWorks from './Pages/How-it-works';
import PricingPage from './Pages/Pricing';
import AboutPage from './Pages/About';
import ContactPage from './Pages/Contact';
import Login from './Pages/Login';
import AdminDashboard from './Pages/admin-dashboard';
import Blog from './Pages/blog';
import ThoughtLeadershipPage from './Pages/blog/pages/ThoughtLeadershipPage';
import NotFound from './Pages/NotFound';
import ValuePropPage from './components/Value/ValuePropPage';
import EditBlog from './Pages/editBlog';
import PremiumContentPackage from './components/Grid/Premium';

// Component to conditionally render layout
const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  if (isAdminRoute || location.pathname === '/404') {
    return (
      <div className="min-h-screen bg-gray-100">
        {children}
      </div>
    );
  }
  
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        {children}
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={
            <>
              <HeroSectionOne />
              <CardHoverEffectDemo />
              <PremiumContentPackage />
              <ProfessionalsSection />
              <InfiniteTestimonials />
              <ValuePropPage />
              <FreeTrialSection />
            </>
          } />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blogs" element={<ThoughtLeadershipPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<Login />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/blog/:id" element={<Blog />} />
          <Route path="/edit-blog/:id" element={<EditBlog />} />

          {/* 404 Catch-all route - MUST be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LayoutWrapper>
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
import React, { useState } from 'react';
import { Check, Zap, Clock, TrendingUp, Users, Award, MessageCircle, DoorOpen } from 'lucide-react';
import './premium.css';

const PremiumContentPackage = () => {
  const [selectedBenefit, setSelectedBenefit] = useState(0);

  const benefits = [
    {
      icon: <Users size={24} />,
      title: "Get noticed by recruiters and peers",
      description: "Stand out in crowded feeds with content that demonstrates expertise"
    },
    {
      icon: <Clock size={24} />,
      title: "Save 2.5+ hours/week on research",
      description: "We analyze trends so you don't have to waste time on research"
    },
    {
      icon: <Award size={24} />,
      title: "Be seen as a thought leader in your niche",
      description: "Consistently share insights that position you as an authority"
    },
    {
      icon: <Clock size={24} />,
      title: "Save 2+ hours/week on writing",
      description: "Our AI-assisted content creation cuts your writing time dramatically"
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Build credibility and authority in your industry",
      description: "Evidence-based content that establishes your reputation"
    },
    {
      icon: <Zap size={24} />,
      title: "Let AI + strategy do the heavy lifting",
      description: "We combine cutting-edge technology with human expertise"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "Spark more conversations and DMs",
      description: "Engaging content that drives meaningful interactions"
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Stay top-of-mind in your network",
      description: "Regular, valuable content keeps you visible to your audience"
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Posts backed by real-time industry trends",
      description: "Content that's always relevant and timely"
    },
    {
      icon: <DoorOpen size={24} />,
      title: "Open new doors (jobs, clients, speaking gigs)",
      description: "Turn your content into tangible career opportunities"
    }
  ];

  return (
    <section className="premium-content-package">
      <div className="container">
        <div className="header-section">
          <h2>Why It Works: Real Results, No Extra Work</h2>
          <p className="subtitle">Professional content strategy that delivers measurable outcomes</p>
        </div>
        
        <div className="content-grid">
          <div className="benefits-column">
            <div className="benefits-list">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className={`benefit-item ${selectedBenefit === index ? 'active' : ''}`}
                  onClick={() => setSelectedBenefit(index)}
                >
                  <div className="benefit-icon">{benefit.icon}</div>
                  <div className="benefit-content">
                    <h4>{benefit.title}</h4>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="divider"></div>
          
          <div className="outcomes-column">
            <div className="outcomes-card">
              <h3>Outcomes You'll Feel</h3>
              <ul className="outcomes-list">
                <li><Check size={18} /> Increased professional visibility</li>
                <li><Check size={18} /> More engagement with your content</li>
                <li><Check size={18} /> Stronger professional reputation</li>
                <li><Check size={18} /> Reduced content creation stress</li>
              </ul>
              
              <div className="pricing-section">
                <h3>Benefits You'll Bank</h3>
                <div className="price-tag">
                  <span className="price">Just $20</span>
                  <span className="price-note">less than 1 coffee/week</span>
                </div>
                <button className="cta-button">
                  Start Building Your Authority
                </button>
                <p className="guarantee">30-day satisfaction guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumContentPackage;
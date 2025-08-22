import React from "react";
import { 
  UserSearch, 
  Rocket, 
  UserCheck, 
  Crown, 
  Megaphone, 
  Lightbulb 
} from "lucide-react";

export function ProfessionalsSection() {
  const professionalCategories = [
    {
      title: "Job Seekers",
      description: "Get noticed by recruiters with smart, relevant posts that highlight your expertise.",
      link: "#",
      icon: <UserSearch className="w-6 h-6 text-[#2C3E50]" />
    },
    {
      title: "Startup Founders",
      description: "Build trust, authority, and attract the right talent, clients, or investors.",
      link: "#",
      icon: <Rocket className="w-6 h-6 text-[#2C3E50]" />
    },
    {
      title: "Passive Professionals",
      description: "Boost your visibility and credibility — even if you're not actively job hunting.",
      link: "#",
      icon: <UserCheck className="w-6 h-6 text-[#2C3E50]" />
    },
    {
      title: "Executives",
      description: "Articulate your vision and leadership in a way that attracts respect and influence.",
      link: "#",
      icon: <Crown className="w-6 h-6 text-[#2C3E50]" />
    },
    {
      title: "Marketers",
      description: "Turn your insights into engaging content that reflects your strategy and creativity.",
      link: "#",
      icon: <Megaphone className="w-6 h-6 text-[#2C3E50]" />
    },
    {
      title: "Thought Leaders",
      description: "Lead conversations in your field and become a go-to voice in your industry.",
      link: "#",
      icon: <Lightbulb className="w-6 h-6 text-[#2C3E50]" />
    },
  ];

  return (
    
    <section className="w-full py-12 md:py-20 bg-[#DAE1E3]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Perfect For</h1>
          <p className="text-xl text-gray-600">
            Professionals who want to build their brand
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {professionalCategories.map((item, idx) => (
            <a
              href={item.link}
              key={idx}
              className="relative group block p-2 h-full w-full"
            >
              <div className="absolute inset-0 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300 border border-gray-200 group-hover:border-blue-300" />
              <div className="relative z-10 p-6 h-full">
                <div className="flex items-center mb-4">
                  <div className="p-2 mr-3 rounded-lg bg-blue-50">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                </div>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300 pl-11">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProfessionalsSection;
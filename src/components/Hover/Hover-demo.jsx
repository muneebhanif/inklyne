import React from "react";
import { 
  Briefcase, 
  Megaphone, 
  Rocket, 
  UserSearch, 
  BarChart2, 
  Lightbulb 
} from "lucide-react";

export function ProfessionalsSection() {
  const professionalCategories = [
    {
      title: "Product Managers",
      description: "Establish your expertise in product development and leadership",
      link: "#",
      icon: <Briefcase className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Marketing Leaders",
      description: "Showcase your strategic vision and campaign successes",
      link: "#",
      icon: <Megaphone className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Startup Founders",
      description: "Build credibility and attract investors to your venture",
      link: "#",
      icon: <Rocket className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Job Seekers",
      description: "Stand out in competitive job markets with thought leadership",
      link: "#",
      icon: <UserSearch className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Consultants",
      description: "Demonstrate your industry knowledge and attract clients",
      link: "#",
      icon: <BarChart2 className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Thought Leaders",
      description: "Shape industry conversations and expand your influence",
      link: "#",
      icon: <Lightbulb className="w-6 h-6 text-blue-600" />
    },
  ];

  return (
    <section className="w-full py-12 md:py-20 bg-[#F4F8FC]">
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
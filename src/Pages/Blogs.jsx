import React from 'react';

// --- Placeholder Data (This would come from your backend/API) ---

const featuredPost = {
  id: 1,
  imageUrl: 'https://i.imgur.com/eB4IgvM.jpeg', // Placeholder image
  category: 'Featured',
  title: '5 LinkedIn Post Formulas That Work in 2025',
  description: 'Discover proven frameworks that top thought leaders use to create engaging content that drives real business results.',
  author: 'Sarah Chen',
  date: '08/15/2025',
};

const blogPosts = [
  {
    id: 2,
    imageUrl: 'https://i.imgur.com/gKjV9i1.jpeg', // Placeholder image
    category: 'Personal Branding',
    title: 'How Product Managers Can Grow Their Personal Brand',
    author: 'Manuel Rodriguez',
    date: '08/14/2025',
  },
  {
    id: 3,
    imageUrl: 'https://i.imgur.com/B941A5C.jpeg', // Placeholder image
    category: 'AI Writing',
    title: 'AI vs Ghostwriters: Which Creates Better Thought...',
    author: 'Jane Doe',
    date: '08/13/2025',
  },
  {
    id: 4,
    imageUrl: 'https://i.imgur.com/uR0EMyD.jpeg', // Placeholder image
    category: 'Psychology',
    title: 'The Psychology Behind Viral LinkedIn Posts',
    author: 'David Lee',
    date: '08/12/2025',
  },
   {
    id: 5,
    imageUrl: 'https://i.imgur.com/x4R2j8L.jpeg', // Placeholder image
    category: 'Leadership',
    title: 'From Zero To Thought Leader: A 90-Day Blueprint',
    author: 'Emily White',
    date: '08/11/2025',
  },
  {
    id: 6,
    imageUrl: 'https://i.imgur.com/cW3CgVl.jpeg', // Placeholder image
    category: 'Strategy',
    title: 'LinkedIn Algorithm Changes: What You Need To Know',
    author: 'Chris Green',
    date: '08/10/2025',
  }
];

// --- Reusable SVG Icon Components ---

const ArrowRightIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UserIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 21V19C20 16.7909 18.2091 15 16 15H8C5.79086 15 4 16.7909 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const CalendarIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


// --- Reusable UI Components ---

const FilterButton = ({ text, active = false }) => (
  <button className={`px-4 py-1.5 text-sm font-medium border rounded-full transition-colors duration-200 ${
    active 
      ? 'bg-blue-100 text-blue-600 border-blue-500' 
      : 'text-gray-600 border-gray-300 hover:bg-gray-100'
  }`}>
    {text}
  </button>
);

const PostCard = ({ post }) => (
  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-lg">
    <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
    <div className="p-5">
      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">{post.category}</span>
      <h3 className="mt-3 text-lg font-bold text-gray-900">{post.title}</h3>
      <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
            <UserIcon />
            <span>{post.author}</span>
        </div>
        <div className="flex items-center gap-1.5">
            <CalendarIcon />
            <span>{post.date}</span>
        </div>
      </div>
       <a href="#" className="inline-flex items-center gap-1 mt-6 font-semibold text-blue-600 hover:text-blue-800">
        Read More <ArrowRightIcon />
      </a>
    </div>
  </div>
);


// --- Main Page Component ---

export default function ThoughtLeadershipPage() {
  const filters = ["Content Strategy", "Personal Branding", "AI Writing", "Psychology"];
  const firstRowPosts = blogPosts.slice(0, 3);
  const secondRowPosts = blogPosts.slice(3, 5);

  return (
    <div className="bg-white font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header Section */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Thought Leadership Insights</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Expert advice, strategies, and insights to elevate your LinkedIn presence
          </p>
        </header>

        {/* Filters Section */}
        <div className="flex justify-center flex-wrap gap-3 mb-16">
          <FilterButton text="All" active={true} />
          {filters.map(filter => <FilterButton key={filter} text={filter} />)}
        </div>

        {/* Featured Post */}
        <div className="flex flex-col md:flex-row gap-8 items-center bg-white border border-gray-200 rounded-lg p-6 mb-16 transition-shadow hover:shadow-xl">
            <div className="md:w-1/2">
                <img src={featuredPost.imageUrl} alt={featuredPost.title} className="rounded-lg w-full object-cover" />
            </div>
            <div className="md:w-1/2">
                <span className="text-sm font-semibold text-blue-600">{featuredPost.category}</span>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">{featuredPost.title}</h2>
                <p className="mt-3 text-gray-600">{featuredPost.description}</p>
                <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <UserIcon />
                        <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <CalendarIcon />
                        <span>{featuredPost.date}</span>
                    </div>
                </div>
                <a href="#" className="inline-flex items-center gap-2 mt-8 font-bold text-blue-600 hover:text-blue-800">
                    Read Article <ArrowRightIcon />
                </a>
            </div>
        </div>
        
        {/* First Grid of Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {firstRowPosts.map(post => <PostCard key={post.id} post={post} />)}
        </div>
        
        {/* Separator Link - Could also be a featured article */}
        <div className="text-center py-8 my-8 border-t border-b border-gray-200">
            <a href="#" className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                LinkedIn Algorithm Changes: What You Need To Know
            </a>
        </div>

        {/* Second Grid of Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
           {secondRowPosts.map(post => <PostCard key={post.id} post={post} />)}
        </div>

       {/* Call to Action Section */}
<div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-lg p-8 md:p-12 lg:p-16 text-center shadow-lg">
  <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight">
    Never Miss an Insight
  </h2>
  <p className="mt-4 max-w-xl mx-auto text-base md:text-lg text-blue-100">
    Get our latest thought leadership strategies delivered to your inbox weekly.
  </p>

  <form className="mt-6 md:mt-8 max-w-lg mx-auto flex flex-col sm:flex-row gap-3 sm:gap-0">
    <input
      type="email"
      placeholder="Enter your email"
      className="flex-grow px-5 py-3 rounded-md sm:rounded-l-md sm:rounded-r-none border border-transparent text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-300 focus:outline-none"
    />
    <button
      type="submit"
      className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-md sm:rounded-l-none sm:rounded-r-md hover:bg-blue-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-600 focus:ring-white"
    >
      Subscribe
    </button>
  </form>
</div>


      </div>
    </div>
  );
}
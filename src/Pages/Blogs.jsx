import React, { useState, useEffect } from 'react';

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

// --- Utility Functions ---
const sanitizeText = (text) => {
  if (!text || typeof text !== 'string') return '';
  // Remove HTML tags and decode HTML entities
  const div = document.createElement('div');
  div.innerHTML = text.replace(/<[^>]*>/g, '');
  return div.textContent || div.innerText || '';
};

const validateBlogPost = (post) => {
  if (!post || typeof post !== 'object') return false;
  
  // Required fields validation
  if (!post.id || (!post.title || typeof post.title !== 'string')) {
    return false;
  }
  
  return true;
};

const formatDate = (dateString) => {
  if (!dateString) return 'No date';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'No date';
    
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit' 
    });
  } catch (e) {
    return 'No date';
  }
};

// --- Reusable UI Components ---
const FilterButton = ({ text, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-1.5 text-sm font-medium border rounded-full transition-colors duration-200 ${
      active 
        ? 'bg-blue-100 text-blue-600 border-blue-500' 
        : 'text-gray-600 border-gray-300 hover:bg-gray-100'
    }`}>
    {sanitizeText(text)}
  </button>
);

// --- The corrected `PostCard` component ---
const PostCard = ({ post }) => {
  const postDate = post.published_date || post.created_at;
  const formattedDate = formatDate(postDate);

  const getImageUrl = () => {
    // Check if the post has a valid image filename
    if (post.image && typeof post.image === 'string') {
      return `http://localhost/blog-api/uploads/${post.image}`;
    }
    return '/placeholder-image.jpg';
  };

  const handleImageError = (e) => {
    e.target.src = '/placeholder-image.jpg';
    e.target.alt = 'Image not available';
  };

  const sanitizedTitle = sanitizeText(post.title);
  const sanitizedCategory = sanitizeText(post.category || 'General');
  const sanitizedAuthor = sanitizeText(post.author || 'Anonymous');

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-lg">
      <img 
        src={getImageUrl()}
        alt={sanitizedTitle || 'Blog post image'} 
        className="w-full h-48 object-cover"
        onError={handleImageError}
        loading="lazy"
      />
      <div className="p-5">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">
          {sanitizedCategory}
        </span>
        <h3 className="mt-3 text-lg font-bold text-gray-900 line-clamp-2">
          {sanitizedTitle}
        </h3>
        <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <UserIcon />
            <span>{sanitizedAuthor}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarIcon />
            <span>{formattedDate}</span>
          </div>
        </div>
        <a 
          href={`/blog/${encodeURIComponent(post.id)}`} 
          className="inline-flex items-center gap-1 mt-6 font-semibold text-blue-600 hover:text-blue-800"
          rel="noopener noreferrer"
        >
          Read More <ArrowRightIcon />
        </a>
      </div>
    </div>
  );
};


// --- Main Page Component ---
export default function ThoughtLeadershipPage() {
  const [blogs, setBlogs] = useState([]);
  const [featuredPost, setFeaturedPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [retryCount, setRetryCount] = useState(0);
  
  const filters = ["All", "Content Strategy", "Personal Branding", "AI Writing", "Psychology"];
  const MAX_RETRIES = 3;
  const API_TIMEOUT = 10000; // 10 seconds

  const fetchBlogs = async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    try {
      setError(null);
      
<<<<<<< HEAD
      const response = await fetch('http://localhost/blog-api/getBlogs.php', {
=======
      const response = await fetch('https://blog-api.ct.ws/blog-api/getBlogs.php', {
>>>>>>> 8d085dcffcba6eb4ce385eaeff62edda5532909a
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        credentials: 'same-origin' // Prevent CSRF attacks
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }
      
      // Check if response is actually JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server returned non-JSON response. Check your PHP API.');
      }
      
      const responseText = await response.text();
      
      // Validate that we got actual JSON, not HTML error
      if (responseText.trim().startsWith('<')) {
        throw new Error('Server returned HTML instead of JSON. Check your PHP API configuration.');
      }
      
      // Check for empty response
      if (!responseText.trim()) {
        throw new Error('Server returned empty response');
      }
      
      let result;
      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        console.error('Raw response:', responseText);
        throw new Error(`Invalid JSON response: ${parseError.message}`);
      }
      
      // Check for API-level errors
      if (result.success === false) {
        throw new Error(result.message || 'API returned an error');
      }
      
      // Handle different API response structures
      let data;
      if (Array.isArray(result)) {
        data = result;
      } else if (result.success && Array.isArray(result.data)) {
        data = result.data;
      } else if (result.data && Array.isArray(result.data)) {
        data = result.data;
      } else {
        throw new Error('API returned unexpected data structure');
      }
      
      // Validate and sanitize data
      const validBlogs = data.filter(validateBlogPost);
      
      if (validBlogs.length === 0) {
        throw new Error('No valid blog posts found in API response');
      }
      
      setBlogs(validBlogs);
      setFeaturedPost(validBlogs[0]);
      setLoading(false);
      setRetryCount(0);
      
    } catch (e) {
      clearTimeout(timeoutId);
      console.error('Error fetching blogs:', e);
      
      let errorMessage = 'Failed to load blog posts';
      
      if (e.name === 'AbortError') {
        errorMessage = 'Request timed out. Please try again.';
      } else if (e.message.includes('HTML instead of JSON')) {
        errorMessage = 'Server configuration error. Please contact support.';
      } else if (e.message.includes('Failed to fetch')) {
        errorMessage = 'Network error. Please check your connection.';
      } else {
        errorMessage = e.message || errorMessage;
      }
      
      setError(errorMessage);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleRetry = () => {
    if (retryCount < MAX_RETRIES) {
      setRetryCount(prev => prev + 1);
      setLoading(true);
      fetchBlogs();
    }
  };

  const filteredBlogs = activeFilter === 'All' 
    ? blogs 
    : blogs.filter(blog => sanitizeText(blog.category) === activeFilter);

  const firstRowPosts = filteredBlogs.slice(1, 4);
  const secondRowPosts = filteredBlogs.slice(4, 6);

  // --- The corrected `getFeaturedImageUrl` function ---
  const getFeaturedImageUrl = (post) => {
    if (post.image && typeof post.image === 'string') {
      return `http://localhost/blog-api/uploads/${post.image}`;
    }
    return '/placeholder-image.jpg';
  };

  const handleFeaturedImageError = (e) => {
    e.target.src = '/placeholder-image.jpg';
    e.target.alt = 'Featured image not available';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blog posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <p className="text-red-600 mb-4">{error}</p>
          {retryCount < MAX_RETRIES && (
            <button 
              onClick={handleRetry}
              className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Try Again ({MAX_RETRIES - retryCount} attempts left)
            </button>
          )}
          {retryCount >= MAX_RETRIES && (
            <p className="text-gray-500 text-sm mt-4">
              Maximum retry attempts reached. Please refresh the page or contact support.
            </p>
          )}
        </div>
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">No blog posts available.</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Thought Leadership Insights
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Expert advice, strategies, and insights to elevate your LinkedIn presence
          </p>
        </header>

        <div className="flex justify-center flex-wrap gap-3 mb-16">
          {filters.map(filter => (
            <FilterButton 
              key={filter} 
              text={filter} 
              active={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>

        {featuredPost && (
          <div className="flex flex-col md:flex-row gap-8 items-center bg-white border border-gray-200 rounded-lg p-6 mb-16 transition-shadow hover:shadow-xl">
              <div className="md:w-1/2">
                  <img 
                    src={getFeaturedImageUrl(featuredPost)}
                    alt={sanitizeText(featuredPost.title) || 'Featured post image'} 
                    className="rounded-lg w-full object-cover"
                    onError={handleFeaturedImageError}
                    loading="eager"
                  />
              </div>
              <div className="md:w-1/2">
                  <span className="text-sm font-semibold text-blue-600">
                    {sanitizeText(featuredPost.category) || 'Featured'}
                  </span>
                  <h2 className="mt-2 text-3xl font-bold text-gray-900 line-clamp-3">
                    {sanitizeText(featuredPost.title)}
                  </h2>
                  <p className="mt-3 text-gray-600 line-clamp-3">
                    {sanitizeText(featuredPost.description) || 'Discover insights from our featured post.'}
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                          <UserIcon />
                          <span>{sanitizeText(featuredPost.author) || 'Anonymous'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                          <CalendarIcon />
                          <span>{formatDate(featuredPost.published_date || featuredPost.created_at)}</span>
                      </div>
                  </div>
                  <a 
                    href={`/blog/${encodeURIComponent(featuredPost.id)}`} 
                    className="inline-flex items-center gap-2 mt-8 font-bold text-blue-600 hover:text-blue-800"
                    rel="noopener noreferrer"
                  >
                      Read Article <ArrowRightIcon />
                  </a>
              </div>
          </div>
        )}
        
        {firstRowPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {firstRowPosts.map(post => <PostCard key={post.id} post={post} />)}
          </div>
        )}
        
        {filteredBlogs.length > 4 && (
          <div className="text-center py-8 my-8 border-t border-b border-gray-200">
              <a 
                href={`/blog/${encodeURIComponent(filteredBlogs[4].id)}`} 
                className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors"
                rel="noopener noreferrer"
              >
                  {sanitizeText(filteredBlogs[4].title)}
              </a>
          </div>
        )}

        {secondRowPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-2 gap-8 mb-16">
            {secondRowPosts.map(post => <PostCard key={post.id} post={post} />)}
          </div>
        )}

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
              required
              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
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

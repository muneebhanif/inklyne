import React, { useState, useEffect } from 'react';
import FilterButton from '../FilterButton';
import BlogCard from '../BlogCard';
import FeaturedPost from '../FeaturedPost';
import Newsletter from '../Newsletter';
import LoadingState from '../LoadingState';
import ErrorState from '../ErrorState';
import { validateBlogPost } from '../utils/blogHelpers';
import { BookOpen, RefreshCcw } from 'lucide-react';

const ThoughtLeadershipPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [featuredPost, setFeaturedPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [retryCount, setRetryCount] = useState(0);
  
  const MAX_RETRIES = 3;
  const API_TIMEOUT = 10000;

  const fetchBlogs = async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    try {
      setError(null);
      const response = await fetch('http://localhost/blog-api/getBlogs.php', {
        method: 'GET',
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      
      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        throw new Error('Server returned non-JSON response');
      }
      
      const result = await response.json();
      
      if (!result.success) throw new Error(result.message || 'API error');
      
      const data = result.data || [];
      const validBlogs = data.filter(validateBlogPost);
      
      setBlogs(validBlogs);
      setFeaturedPost(validBlogs[0] || null);
      setLoading(false);
      setRetryCount(0);
      
    } catch (e) {
      clearTimeout(timeoutId);
      console.error('Error fetching blogs:', e);
      setError(e.message);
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

  const getCategories = () => {
    const categories = new Set(['All']);
    blogs.forEach(blog => {
      if (blog.category) categories.add(blog.category);
    });
    return Array.from(categories);
  };

  const filteredBlogs = activeFilter === 'All' 
    ? blogs 
    : blogs.filter(blog => blog.category === activeFilter);

  const firstRowPosts = filteredBlogs.slice(1, 4);
  const secondRowPosts = filteredBlogs.slice(4, 6);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} retryCount={retryCount} MAX_RETRIES={MAX_RETRIES} onRetry={handleRetry} />;
  if (blogs.length === 0) {
    return (
      <div className="bg-white font-sans min-h-screen">
        <header className="relative text-center mb-10 min-h-[40vh] md:min-h-[50vh] flex items-center justify-center bg-cover bg-center bg-no-repeat">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80")'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-blue-800/30 to-transparent"></div>
          <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-lg">
              Thought Leadership Insights
            </h1>
            <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto drop-shadow-md">
              Expert advice, strategies, and insights to elevate your LinkedIn presence
            </p>
          </div>
        </header>
        <div className="max-w-4xl mx-auto text-center py-16 px-4">
          <BookOpen className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">No Blogs Found</h2>
          <p className="text-gray-600 text-lg mb-6">
            It looks like there are no blog posts available at the moment. Check back soon for fresh insights and strategies!
          </p>
          <button
            onClick={fetchBlogs}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCcw size={20} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white font-sans">
      <header className="relative text-center mb-10 min-h-[40vh] md:min-h-[50vh] flex items-center justify-center bg-cover bg-center bg-no-repeat">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80")'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-blue-800/30 to-transparent"></div>
        <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-lg">
            Thought Leadership Insights
          </h1>
          <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto drop-shadow-md">
            Expert advice, strategies, and insights to elevate your LinkedIn presence
          </p>
        </div>
      </header>

      <div className="flex justify-center flex-wrap gap-3 mb-16">
        {getCategories().map(filter => (
          <FilterButton 
            key={filter} 
            text={filter} 
            active={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          />
        ))}
      </div>

      {featuredPost && <FeaturedPost post={featuredPost} />}
      
      {firstRowPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
          {firstRowPosts.map(post => <BlogCard key={post.id} post={post} />)}
        </div>
      )}
      
      {filteredBlogs.length > 4 && (
        <div className="text-center py-8 my-8 border-t border-b border-gray-200 max-w-6xl mx-auto">
          <a 
            href={`/blog/${encodeURIComponent(filteredBlogs[4].id)}`} 
            className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors"
            rel="noopener noreferrer"
          >
            {filteredBlogs[4].title}
          </a>
        </div>
      )}

      {secondRowPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-6xl mx-auto">
          {secondRowPosts.map(post => <BlogCard key={post.id} post={post} />)}
        </div>
      )}

      <Newsletter />
    </div>
  );
};

export default ThoughtLeadershipPage;
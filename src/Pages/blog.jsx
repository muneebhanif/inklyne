import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, User, Calendar } from 'lucide-react';

const API_BASE_URL = 'http://http://inklyne.atwebpages.com/blog-api'; 

const Blog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/getBlog.php?id=${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        if (!data.success || !data.data) {
          throw new Error(data.message || 'Blog post not found');
        }
        
        setBlog(data.data);
      } catch (error) {
        console.error('Error fetching blog:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="text-center py-16 px-4">
        <p className="text-red-500 text-lg mb-4">Error loading blog: {error || 'Blog post not found.'}</p>
        <Link to="/" className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300 inline-block">
          Back to Home
        </Link>
      </div>
    );
  }

  const formattedDate = blog.created_at 
    ? new Date(blog.created_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }) 
    : 'Date not available';

  const getImageUrl = () => {
    if (!blog.image) return '/placeholder-image.jpg';
    return `${API_BASE_URL}/uploads/${blog.image}`;
  };

  return (
    <div className="bg-gray-50 font-sans py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white shadow-xl rounded-lg overflow-hidden">
        
        {/* Featured Image */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
          <img
            src={getImageUrl()}
            alt={blog.title}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = '/placeholder-image.jpg'; }}
          />
        </div>

        {/* Blog Content Section */}
        <div className="p-6 md:p-10">
          
          {/* Header */}
          <header className="mb-6">
            <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-3">
              {blog.category || 'General'}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
              {blog.title}
            </h1>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-blue-500" />
                <span>By {blog.author || 'Anonymous'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-500" />
                <span>{formattedDate}</span>
              </div>
            </div>
          </header>

          {/* Main Article Body */}
          <article className="prose prose-lg sm:prose-xl max-w-none text-gray-700 leading-relaxed">
            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
          </article>
          
          {/* Back Button */}
          <div className="mt-10 pt-6 border-t border-gray-200">
            <Link to="/" className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-300">
              <ArrowRight className="transform rotate-180 w-5 h-5" />
              Back to all articles
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
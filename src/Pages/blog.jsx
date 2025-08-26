import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, User, Calendar, Clock } from 'lucide-react';

const API_BASE_URL = 'http://localhost/blog-api'; 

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

  // Calculate reading time (approx 200 words per minute)
  const calculateReadingTime = (content) => {
    if (!content) return '2 min read';
    const text = content.replace(/<[^>]*>/g, ''); // Strip HTML tags
    const wordCount = text.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);
    return `${readingTime} min read`;
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/blogs" className="inline-flex items-center gap-2 font-medium text-blue-600 hover:text-blue-800 transition-colors duration-300">
            <ArrowRight className="transform rotate-180 w-5 h-5" />
            Back to all articles
          </Link>
        </div>

        {/* Main Content Card */}
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          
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
            <header className="mb-8">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                {blog.category || 'General'}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                {blog.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-500" />
                  <span>By {blog.author || 'Anonymous'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span>{formattedDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>{calculateReadingTime(blog.content)}</span>
                </div>
              </div>
            </header>

            {/* Main Article Body with improved typography */}
            <article className="text-gray-700 leading-relaxed">
              <div 
                className="max-w-none break-words overflow-wrap-anywhere"
                dangerouslySetInnerHTML={{ __html: blog.content }} 
                style={{
                  lineHeight: '1.7',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere'
                }}
              />
            </article>
            
            {/* Tags (if available) */}
            {blog.tags && (
              <div className="mt-10 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Tags:</h3>
                <div className="flex flex-wrap gap-2">
                  {blog.tags.split(',').map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inline styles for article content */}
      <style>{`
        .break-words p {
          margin-bottom: 1.5rem;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .break-words h2 {
          font-size: 1.8rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          color: #2d3748;
        }
        .break-words h3 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: #2d3748;
        }
        .break-words img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 2rem 0;
        }
        .break-words blockquote {
          border-left: 4px solid #4299e1;
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          color: #4a5568;
        }
        .break-words ul, .break-words ol {
          margin: 1.5rem 0;
          padding-left: 1.5rem;
        }
        .break-words li {
          margin-bottom: 0.5rem;
        }
        .break-words a {
          color: #4299e1;
          text-decoration: underline;
        }
        .break-words code {
          background-color: #f7fafc;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: monospace;
          word-break: break-all;
        }
        .break-words pre {
          background-color: #f7fafc;
          padding: 1rem;
          border-radius: 8px;
          overflow-x: auto;
          margin: 1.5rem 0;
        }
      `}</style>
    </div>
  );
};

export default Blog;
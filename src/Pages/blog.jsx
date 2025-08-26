import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Clock, Tag, AlertTriangle } from 'lucide-react';

// It's best practice to store your API URL in an environment variable
const API_BASE_URL = 'http://localhost/blog-api';

// --- Reusable Components for Loading and Error States (No Changes Here) ---

const BlogSkeleton = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
      {/* ... skeleton code remains the same ... */}
    </div>
);

const ErrorDisplay = ({ message }) => (
    <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        {/* ... error display code remains the same ... */}
    </div>
);


// --- Main Blog Component ---

const Blog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect and other functions remain the same
  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE_URL}/getBlog.php?id=${id}`);
        if (!response.ok) {
          throw new Error(`Network response was not ok. Status: ${response.status}`);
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
    return <BlogSkeleton />;
  }

  if (error || !blog) {
    return <ErrorDisplay message={error || 'The blog post you are looking for could not be found.'} />;
  }

  const formattedDate = new Date(blog.created_at).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const getImageUrl = () => {
    if (!blog.image) return '/placeholder-image.jpg';
    return `${API_BASE_URL}/uploads/${blog.image}`;
  };

  const calculateReadingTime = (content) => {
    if (!content) return '1 min read';
    const text = content.replace(/<[^>]*>/g, '');
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const readingTime = Math.ceil(wordCount / 200);
    return `${readingTime > 0 ? readingTime : 1} min read`;
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="mb-8">
          <Link to="/blogs" className="inline-flex items-center gap-2 font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300">
            <ArrowLeft className="w-5 h-5" />
            Back to all articles
          </Link>
        </div>

        {/* UPDATED LAYOUT CONTAINER */}
        <div className="flex flex-col lg:flex-row lg:gap-12">
          
          {/* Main Content (Visually second on mobile, first on desktop) */}
          <div className="lg:w-2/3 order-2 lg:order-1 bg-white p-6 md:p-10 rounded-lg shadow-lg">
            <div className="mb-8">
              <img
                src={getImageUrl()}
                alt={blog.title}
                className="w-full max-h-[500px] object-cover rounded-lg bg-gray-200"
                onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder-image.jpg'; }}
              />
            </div>
            
            <article className="prose prose-lg max-w-none break-words">
              <div 
                className="article-content"
                dangerouslySetInnerHTML={{ __html: blog.content }} 
              />
            </article>
          </div>

          {/* Sidebar (Visually first on mobile, second on desktop) */}
          <div className="lg:w-1/3 order-1 lg:order-2">
            <div className="bg-white p-6 rounded-lg shadow-lg sticky top-8">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                {blog.category || 'General'}
              </span>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
                {blog.title}
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                {blog.description || 'A detailed article about the topic. Read on to learn more.'}
              </p>
              
              <div className="space-y-4 text-sm text-gray-600 border-t pt-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-blue-500" />
                  <span>By <strong className="font-semibold text-gray-800">{blog.author || 'Admin'}</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <span>Published on <strong className="font-semibold text-gray-800">{formattedDate}</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-500" />
                  <strong className="font-semibold text-gray-800">{calculateReadingTime(blog.content)}</strong>
                </div>
                {blog.tags && blog.tags.length > 0 && (
                  <div className="flex items-start gap-3 pt-2">
                    <Tag className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                    <div className="flex flex-wrap gap-2">
                      {blog.tags.split(',').map((tag) => (
                        <span key={tag} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
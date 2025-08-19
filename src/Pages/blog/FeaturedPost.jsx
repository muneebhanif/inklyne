import React from 'react';
import { sanitizeText, formatDate, getImageUrl } from './utils/blogHelpers';
import UserIcon from './icons/UserIcon';
import CalendarIcon from './icons/CalendarIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';

const FeaturedPost = ({ post }) => {
  const handleImageError = (e) => {
    e.target.src = '/placeholder-image.jpg';
    e.target.alt = 'Featured image not available';
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center bg-white border border-gray-200 rounded-lg p-6 mb-16 transition-shadow hover:shadow-xl">
      <div className="md:w-1/2">
        <img 
          src={getImageUrl(post.image)}
          alt={sanitizeText(post.title) || 'Featured post image'} 
          className="rounded-lg w-full object-cover"
          onError={handleImageError}
          loading="eager"
        />
      </div>
      <div className="md:w-1/2">
        <span className="text-sm font-semibold text-blue-600">
          {sanitizeText(post.category) || 'Featured'}
        </span>
        <h2 className="mt-2 text-3xl font-bold text-gray-900 line-clamp-3">
          {sanitizeText(post.title)}
        </h2>
        <p className="mt-3 text-gray-600 line-clamp-3">
          {sanitizeText(post.description) || 'Discover insights from our featured post.'}
        </p>
        <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <UserIcon />
            <span>{sanitizeText(post.author) || 'Anonymous'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarIcon />
            <span>{formatDate(post.published_date || post.created_at)}</span>
          </div>
        </div>
        <a 
          href={`/blog/${encodeURIComponent(post.id)}`} 
          className="inline-flex items-center gap-2 mt-8 font-bold text-blue-600 hover:text-blue-800"
          rel="noopener noreferrer"
        >
          Read Article <ArrowRightIcon />
        </a>
      </div>
    </div>
  );
};

export default FeaturedPost;
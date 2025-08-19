import React from 'react';

import { sanitizeText, formatDate, getImageUrl } from './utils/blogHelpers';
import UserIcon from './icons/UserIcon';
import CalendarIcon from './icons/CalendarIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';

const BlogCard = ({ post }) => {
  const postDate = post.published_date || post.created_at;
  const formattedDate = formatDate(postDate);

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
        src={getImageUrl(post.image)}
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

export default BlogCard;
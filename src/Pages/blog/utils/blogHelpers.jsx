import React from 'react';

export const sanitizeText = (text) => {
  if (!text || typeof text !== 'string') return '';
  const div = document.createElement('div');
  div.innerHTML = text.replace(/<[^>]*>/g, '');
  return div.textContent || div.innerText || '';
};

export const validateBlogPost = (post) => {
  if (!post || typeof post !== 'object') return false;
  if (!post.id || (!post.title || typeof post.title !== 'string')) {
    return false;
  }
  return true;
};

export const formatDate = (dateString) => {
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

export const getImageUrl = (image, basePath = 'http://localhost/blog-api/uploads/') => {
  if (image && typeof image === 'string') {
    return `${basePath}${image}`;
  }
  return '/placeholder-image.jpg';
};
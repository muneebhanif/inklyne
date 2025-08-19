import React from 'react';

import { sanitizeText } from './utils/blogHelpers';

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

export default FilterButton;
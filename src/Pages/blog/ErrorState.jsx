import React from 'react';

const ErrorState = ({ error, retryCount, MAX_RETRIES, onRetry }) => (
  <div className="text-center py-16">
    <div className="max-w-md mx-auto">
      <p className="text-red-600 mb-4">{error}</p>
      {retryCount < MAX_RETRIES && (
        <button 
          onClick={onRetry}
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

export default ErrorState;
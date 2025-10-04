import React from 'react';

// Full screen loading component
export const PageLoader = ({ message = "Loading..." }) => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-6">
          {/* Spinning ring */}
          <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-purple-500 animate-spin"></div>
          
          {/* Inner pulsing dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mb-2">EchoNet</h2>
        <p className="text-gray-400">{message}</p>
      </div>
    </div>
  );
};

// Component loading spinner
export const ComponentLoader = ({ size = 'md', message }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className={`relative ${sizeClasses[size]} mb-2`}>
        <div className="absolute inset-0 rounded-full border-2 border-white/20"></div>
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 animate-spin"></div>
      </div>
      {message && <p className="text-gray-400 text-sm">{message}</p>}
    </div>
  );
};

// Inline loading spinner
export const InlineLoader = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin opacity-60"></div>
      <span className="text-sm opacity-60">Loading...</span>
    </div>
  );
};

// Button loading state
export const ButtonLoader = ({ loading, children, ...props }) => {
  return (
    <button 
      {...props} 
      disabled={loading || props.disabled}
      className={`${props.className} ${loading ? 'cursor-not-allowed opacity-70' : ''}`}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

// Skeleton loading for cards/content
export const SkeletonLoader = ({ className = '', lines = 3 }) => {
  return (
    <div className={`animate-pulse ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div 
          key={i}
          className={`bg-white/10 rounded h-4 mb-3 ${
            i === lines - 1 ? 'w-2/3' : 'w-full'
          }`}
        ></div>
      ))}
    </div>
  );
};

// Data loading with retry
export const DataLoader = ({ 
  loading, 
  error, 
  onRetry, 
  children, 
  emptyMessage = "No data available" 
}) => {
  if (loading) {
    return <ComponentLoader message="Loading data..." />;
  }

  if (error) {
    return (
      <div className="text-center p-6">
        <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <p className="text-red-400 mb-4">Failed to load data</p>
        <p className="text-gray-400 text-sm mb-4">{error.message || 'Something went wrong'}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (!children) {
    return (
      <div className="text-center p-6 text-gray-400">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return children;
};

export default {
  PageLoader,
  ComponentLoader,
  InlineLoader,
  ButtonLoader,
  SkeletonLoader,
  DataLoader
};
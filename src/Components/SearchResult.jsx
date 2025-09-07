// Enhanced SearchResults component with better image handling
import React from "react";
import { Link } from "react-router-dom";

const SearchResults = ({ results }) => {
  // Make sure results is always an array
  const newsArray = Array.isArray(results) ? results : [];

  if (newsArray.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <div className="mb-4">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <p className="text-lg">कुनै परिणाम फेला परेन।</p>
        <p className="text-sm text-gray-400 mt-1">फरक शब्दहरू प्रयोग गरेर फेरि खोज्नुहोस्।</p>
      </div>
    );
  }

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    
    // If it's already a full URL, return as is
    if (imagePath.startsWith('http')) return imagePath;
    
    // If it starts with /uploads, add base URL
    if (imagePath.startsWith('/uploads')) {
      return `https://galyangpost.com${imagePath}`;
    }
    
    // If it's just a filename, add full path
    return `https://galyangpost.com/uploads/${imagePath}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {newsArray.map((news) => (
        <Link key={news.id || news._id} to={`/news/${news.id || news._id}`}>
          <div className="bg-white border rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden">
            {/* Image Section */}
            <div className="relative h-48 bg-gray-200">
              {(news.image1 || news.image2) ? (
                <img
                  src={getImageUrl(news.image1 || news.image2)}
                  alt={news.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to second image if first fails
                    if (news.image1 && news.image2 && e.target.src.includes(news.image1)) {
                      e.target.src = getImageUrl(news.image2);
                    } else {
                      // Show placeholder if both images fail
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }
                  }}
                />
              ) : null}
              
              {/* Fallback placeholder */}
              <div 
                className={`absolute inset-0 flex items-center justify-center bg-gray-200 ${
                  (news.image1 || news.image2) ? 'hidden' : 'flex'
                }`}
                style={{ display: (news.image1 || news.image2) ? 'none' : 'flex' }}
              >
                <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>

              {/* Category Badge */}
              {news.category && (
                <div className="absolute top-2 left-2">
                  <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {news.category}
                  </span>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2 line-clamp-2 text-gray-800">
                {news.title}
              </h2>
              <p className="text-sm text-gray-600 line-clamp-3">
                {news.summary && news.summary.length > 120
                  ? news.summary.slice(0, 120) + "..."
                  : news.summary}
              </p>
              
              {/* Date */}
              {news.date && (
                <div className="mt-3 text-xs text-gray-500">
                  {new Date(news.date).toLocaleDateString('ne-NP', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchResults;
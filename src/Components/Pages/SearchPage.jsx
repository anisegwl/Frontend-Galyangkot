// src/Components/Pages/SearchPage.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import SearchResults from "../SearchResult"; // Your existing SearchResults component

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const query = searchParams.get("q");

  const performSearch = async (searchQuery) => {
    if (!searchQuery || searchQuery.trim() === "") {
      setResults([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://galyangpost.com/api/news/search?q=${encodeURIComponent(searchQuery)}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error("Search error:", err);
      setError("खोजी गर्दा समस्या भयो। कृपया फेरि प्रयास गर्नुहोस्।");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query, location.search]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            खोज परिणामहरू
          </h1>
          {query && (
            <p className="text-gray-600">
              "<span className="font-semibold">{query}</span>" को लागि परिणामहरू
            </p>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">खोजी गरिंदै...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* No Query */}
        {!query && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              खोज्नको लागि माथिको खोज बाकसमा शब्द टाइप गर्नुहोस्।
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && !error && query && (
          <>
            <div className="mb-4 text-sm text-gray-600">
              {results.length} परिणामहरू फेला परे
            </div>
            <SearchResults results={results} />
          </>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
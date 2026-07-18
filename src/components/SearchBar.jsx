import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch, value = '', placeholder = "Search movies by title..." }) {
  const [query, setQuery] = useState(value);

  // Sync internal state if URL parameter changes externally
  useEffect(() => {
    setQuery(value);
  }, [value]);

  // Handle debounced search triggers (400ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== value) {
        onSearch(query);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query, onSearch, value]);

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className="relative flex items-center bg-gray-950 border border-gray-800/80 rounded-full py-1 pl-4 pr-1 focus-within:border-rose-500/40 focus-within:ring-1 focus-within:ring-rose-500/20 transition-all duration-300 shadow-lg">
      <Search className="w-4 h-4 text-gray-400 shrink-0" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent border-none text-white text-xs md:text-sm outline-none px-3 py-1.5 placeholder-gray-500"
      />
      {query && (
        <button
          onClick={handleClear}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-colors cursor-pointer mr-1"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

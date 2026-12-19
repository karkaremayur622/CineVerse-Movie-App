import React, { useState, useEffect } from 'react';
import { Film, AlertTriangle } from 'lucide-react';
import { searchMovies, hasValidApiKey } from '../services/api';
import MovieCard from './MovieCard';
import Loader from './Loader';

export default function SearchResults({ searchQuery }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    if (!hasValidApiKey()) {
      setResults([]);
      setError('TMDB API key is missing. Click "Setup API Key" in the top bar to add your key.');
      return;
    }

    const loadSearch = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await searchMovies(searchQuery);
        setResults(data || []);
      } catch (err) {
        console.error('Error searching movies:', err);
        setError('Search failed. Please check connection or API key validity.');
      } finally {
        setLoading(false);
      }
    };

    loadSearch();
  }, [searchQuery]);

  if (loading) {
    return (
      <div className="py-12">
        <Loader skeleton={true} count={12} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertTriangle className="w-10 h-10 text-rose-500 mb-3" />
        <p className="text-gray-400">{error}</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Film className="w-12 h-12 text-gray-600 mb-4 animate-pulse" />
        <h3 className="text-xl font-bold text-gray-300">Movie Not Found</h3>
        <p className="text-gray-500 text-sm mt-1">We couldn't find any movies matching "{searchQuery}".</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

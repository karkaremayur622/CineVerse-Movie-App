import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';
import SearchResults from '../components/SearchResults';

export default function Favorites() {
  const { favorites } = useFavorites();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  // Intercept and show search results if searchQuery exists
  if (searchQuery) {
    return (
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 min-h-screen">
        <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-white mb-6 tracking-tight">
          Search Results for <span className="text-rose-500">"{searchQuery}"</span>
        </h2>
        <SearchResults searchQuery={searchQuery} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 min-h-[70vh] flex flex-col">
      {/* Header Info */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800/60">
        <div>
          <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-white tracking-tight">
            My Favorites
          </h2>
          <p className="text-gray-400 text-xs md:text-sm mt-1">
            Your collection of movies saved locally.
          </p>
        </div>
        
        {favorites.length > 0 && (
          <span className="px-3.5 py-1.5 bg-rose-500/10 border border-rose-500/35 text-rose-400 text-xs font-semibold rounded-full shadow-sm">
            {favorites.length} {favorites.length === 1 ? 'Movie' : 'Movies'}
          </span>
        )}
      </div>

      {/* Favorites Display */}
      {favorites.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center py-16 text-center max-w-sm mx-auto">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-rose-500/10 rounded-full blur-xl animate-pulse" />
            <div className="relative p-5 bg-rose-500/10 border border-rose-500/25 rounded-full">
              <Heart className="w-10 h-10 text-rose-500 animate-pulse" />
            </div>
          </div>

          <h3 className="font-heading font-bold text-xl text-white mb-2">Your Collection is Empty</h3>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            Create your ultimate watch list. Tap the heart icon on any movie card, and it will be saved here.
          </p>

          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg hover:shadow-rose-600/25 cursor-pointer"
          >
            <span>Explore Movies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

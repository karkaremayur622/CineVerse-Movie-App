import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { getImageUrl } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

export default function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const favorited = isFavorite(movie.id);

  const handleFavoriteToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites({
        id: movie.id,
        title: movie.title || movie.name,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date || movie.first_air_date,
      });
    }
  };

  const posterUrl = movie.poster_path
    ? getImageUrl(movie.poster_path, 'w500')
    : 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop';

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const releaseYear = movie.release_date
    ? movie.release_date.split('-')[0]
    : movie.first_air_date
    ? movie.first_air_date.split('-')[0]
    : 'N/A';

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative flex flex-col bg-gray-900/30 rounded-2xl overflow-hidden border border-gray-800/40 hover:border-rose-500/40 hover:bg-gray-900/80 transition-all duration-300 transform hover:-translate-y-1.5 shadow-lg select-none"
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-950">
        <img
          src={posterUrl}
          alt={movie.title || movie.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Shadow overlay visible on card hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-yellow-500/20 text-xs font-semibold text-yellow-400">
          <Star className="w-3 h-3 fill-yellow-400" />
          <span>{rating}</span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer ${
            favorited
              ? 'bg-rose-500 border-rose-400 text-white shadow-lg shadow-rose-500/25'
              : 'bg-black/50 border-white/10 text-gray-300 hover:text-white hover:bg-black/75'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-white' : ''}`} />
        </button>
      </div>

      {/* Movie Details Info */}
      <div className="p-4 flex flex-col flex-grow">
        <h4 className="font-heading font-semibold text-sm text-gray-100 group-hover:text-rose-400 line-clamp-1 transition-colors duration-200">
          {movie.title || movie.name}
        </h4>
        <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
          <span>{releaseYear}</span>
          <span className="capitalize px-1.5 py-0.5 rounded bg-gray-800/40 text-[10px] text-gray-400 border border-gray-800/50">
            Movie
          </span>
        </div>
      </div>
    </Link>
  );
}

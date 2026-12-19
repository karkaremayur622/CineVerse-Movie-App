import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Star, Heart, Calendar, Clock, Play, User, AlertTriangle, ArrowLeft } from 'lucide-react';
import {
  fetchMovieDetails,
  fetchMovieCredits,
  fetchMovieVideos,
  fetchMovieRecommendations,
  getImageUrl,
  hasValidApiKey,
} from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import Loader from '../components/Loader';
import MovieCard from '../components/MovieCard';
import SearchResults from '../components/SearchResults';

export default function MovieDetails() {
  const { id } = useParams();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [director, setDirector] = useState('');
  const [trailerKey, setTrailerKey] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const trailerRef = useRef(null);

  useEffect(() => {
    // If user is searching, don't fetch movie details, they are viewing search results
    if (searchQuery) return;

    if (!hasValidApiKey()) {
      setLoading(false);
      setError('TMDB API key is missing. Click "Setup API Key" in the top bar to add your key.');
      return;
    }

    const loadDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const [movieData, creditsData, videosData, recommendationsData] = await Promise.all([
          fetchMovieDetails(id),
          fetchMovieCredits(id),
          fetchMovieVideos(id),
          fetchMovieRecommendations(id),
        ]);

        setMovie(movieData);
        
        if (creditsData) {
          setCast(creditsData.cast?.slice(0, 10) || []);
          const directorObj = creditsData.crew?.find((member) => member.job === 'Director');
          setDirector(directorObj ? directorObj.name : 'Unknown');
        }

        if (videosData && videosData.results) {
          const trailer = videosData.results.find(
            (vid) => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
          );
          setTrailerKey(trailer ? trailer.key : '');
        }

        setRecommendations(recommendationsData || []);
      } catch (err) {
        console.error('Error fetching details:', err);
        setError('Failed to load movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
    
    // Auto-scroll to top on navigation/reload
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id, searchQuery]);

  // Intercept view to show search results if searchQuery exists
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-[#030712] flex flex-col items-center justify-center px-4 text-center">
        <AlertTriangle className="w-12 h-12 text-rose-500 mb-4 animate-pulse" />
        <h2 className="text-xl font-bold text-white mb-2">Error Loading Movie</h2>
        <p className="text-gray-400 text-sm max-w-md mb-6">{error || 'Movie not found.'}</p>
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(movie.id);

  const handleFavoriteToggle = () => {
    if (favorited) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date,
      });
    }
  };

  const handleScrollToTrailer = () => {
    if (trailerRef.current) {
      trailerRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const formatRuntime = (mins) => {
    if (!mins) return 'N/A';
    const hrs = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return hrs > 0 ? `${hrs}h ${remainingMins}m` : `${remainingMins}m`;
  };

  const posterUrl = movie.poster_path
    ? getImageUrl(movie.poster_path, 'w500')
    : 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop';
  
  const backdropUrl = movie.backdrop_path
    ? getImageUrl(movie.backdrop_path, 'original')
    : '';

  return (
    <div className="min-h-screen bg-[#030712] pb-20">
      {/* 1. Backdrop Hero Banner */}
      <div className="relative w-full h-[45vh] md:h-[60vh] bg-gray-950 overflow-hidden">
        {backdropUrl && (
          <div className="absolute inset-0">
            <img
              src={backdropUrl}
              alt={movie.title}
              className="w-full h-full object-cover object-top opacity-30 md:opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent" />
          </div>
        )}
        <div className="absolute bottom-6 left-4 md:left-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white bg-gray-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-gray-800/80 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Browse</span>
          </Link>
        </div>
      </div>

      {/* 2. Details Content Block */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative -mt-32 md:-mt-48 z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          
          {/* Poster Section */}
          <div className="w-48 sm:w-56 md:w-64 lg:w-72 mx-auto md:mx-0 shrink-0">
            <div className="rounded-2xl overflow-hidden border-2 border-gray-800 shadow-2xl bg-gray-950 aspect-[2/3]">
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info Details Section */}
          <div className="flex-grow flex flex-col justify-end text-center md:text-left mt-4 md:mt-0">
            {movie.tagline && (
              <span className="text-rose-400 text-sm font-semibold italic tracking-wide block mb-2">
                "{movie.tagline}"
              </span>
            )}
            
            <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4 leading-tight">
              {movie.title}
            </h1>

            {/* Quick Specs metadata */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6 text-sm text-gray-300 font-medium">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4.5 h-4.5 fill-yellow-400" />
                <span className="font-bold text-white">{movie.vote_average?.toFixed(1) || 'N/A'}</span>
                <span className="text-gray-500">/10</span>
              </div>
              <span className="text-gray-700 hidden sm:inline">|</span>
              <div className="flex items-center gap-1">
                <Calendar className="w-4.5 h-4.5 text-gray-400" />
                <span>{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</span>
              </div>
              <span className="text-gray-700 hidden sm:inline">|</span>
              <div className="flex items-center gap-1">
                <Clock className="w-4.5 h-4.5 text-gray-400" />
                <span>{formatRuntime(movie.runtime)}</span>
              </div>
            </div>

            {/* Genre Badges */}
            {movie.genres && (
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-gray-900 border border-gray-800/80 text-gray-300 rounded-full text-xs font-semibold"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Synopsis Overview */}
            <div className="mb-6">
              <h3 className="font-heading font-bold text-lg text-white mb-2 pl-2.5 border-l-2 border-rose-500">
                Overview
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed text-justify md:text-left">
                {movie.overview || "No overview available."}
              </p>
            </div>

            {/* Crew and Status Grid */}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-900 py-6 mb-8 text-sm">
              <div>
                <span className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-0.5">Director</span>
                <span className="font-medium text-white text-base">{director}</span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs font-semibold uppercase tracking-wider mb-0.5">Status</span>
                <span className="font-medium text-white text-base">{movie.status || 'Released'}</span>
              </div>
            </div>

            {/* Call To Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              {trailerKey && (
                <button
                  onClick={handleScrollToTrailer}
                  className="flex items-center gap-2 px-6 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-rose-600/20 cursor-pointer"
                >
                  <Play className="w-4.5 h-4.5 fill-white" />
                  <span>Play Trailer</span>
                </button>
              )}
              
              <button
                onClick={handleFavoriteToggle}
                className={`flex items-center gap-2 px-6 py-3.5 rounded-xl border font-semibold text-sm transition-all duration-300 cursor-pointer ${
                  favorited
                    ? 'bg-rose-955/20 border-rose-500/40 text-rose-400 hover:bg-rose-950/40'
                    : 'bg-gray-900 border-gray-800 text-gray-300 hover:text-white hover:border-gray-700'
                }`}
              >
                <Heart className={`w-4.5 h-4.5 ${favorited ? 'fill-current' : ''}`} />
                <span>{favorited ? 'In Favorites' : 'Add to Favorites'}</span>
              </button>
            </div>

          </div>
        </div>

        {/* 3. Cast Section */}
        {cast && cast.length > 0 && (
          <div className="mt-16">
            <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-6 pl-3 border-l-4 border-rose-500 tracking-wide">
              Top Billed Cast
            </h3>
            
            <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar custom-scrollbar snap-x snap-mandatory">
              {cast.map((actor) => (
                <div
                  key={actor.id}
                  className="w-[100px] sm:w-[120px] shrink-0 text-center snap-start"
                >
                  <div className="aspect-square rounded-2xl overflow-hidden mb-3 border border-gray-800 shadow-md bg-gray-950">
                    {actor.profile_path ? (
                      <img
                        src={getImageUrl(actor.profile_path, 'w185')}
                        alt={actor.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-900 text-gray-500">
                        <User className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                  <h4 className="font-semibold text-xs text-gray-100 line-clamp-1">{actor.name}</h4>
                  <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{actor.character}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Official Trailer Embed */}
        {trailerKey && (
          <div ref={trailerRef} className="mt-16 scroll-mt-24">
            <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-6 pl-3 border-l-4 border-rose-500 tracking-wide">
              Official Trailer
            </h3>
            <div className="aspect-video max-w-4xl mx-auto rounded-3xl overflow-hidden border border-gray-800 bg-gray-950 shadow-2xl">
              <iframe
                title="Movie Trailer"
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${trailerKey}?rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="border-none"
              />
            </div>
          </div>
        )}

        {/* 5. Recommended Movies Section */}
        {recommendations && recommendations.length > 0 && (
          <div className="mt-16">
            <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-6 pl-3 border-l-4 border-rose-500 tracking-wide">
              Recommendations
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {recommendations.slice(0, 6).map((recMovie) => (
                <MovieCard key={recMovie.id} movie={recMovie} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

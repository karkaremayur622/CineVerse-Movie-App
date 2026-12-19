import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Star, Play, Info, Film, AlertTriangle } from 'lucide-react';
import MovieSlider from '../components/MovieSlider';
import SearchResults from '../components/SearchResults';
import Loader from '../components/Loader';
import {
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchUpcomingMovies,
  getImageUrl,
  hasValidApiKey,
  setApiKey,
} from '../services/api';

export default function Home() {
  const [hasKey, setHasKey] = useState(hasValidApiKey());
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  // Dashboard states
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);
  const [dashLoading, setDashLoading] = useState(hasValidApiKey());
  const [dashError, setDashError] = useState('');

  // Local key configuration input state
  const [keyInput, setKeyInput] = useState('');

  // Load Dashboard Data
  useEffect(() => {
    if (!hasKey) return;

    const loadDashboard = async () => {
      setDashLoading(true);
      setDashError('');
      try {
        const [trendingData, popularData, topRatedData, upcomingData] = await Promise.all([
          fetchTrendingMovies(),
          fetchPopularMovies(),
          fetchTopRatedMovies(),
          fetchUpcomingMovies(),
        ]);

        setTrending(trendingData || []);
        setPopular(popularData || []);
        setTopRated(topRatedData || []);
        setUpcoming(upcomingData || []);

        if (trendingData && trendingData.length > 0) {
          const withBackdrop = trendingData.filter(m => m.backdrop_path);
          setHeroMovie(withBackdrop.length > 0 ? withBackdrop[0] : trendingData[0]);
        }
      } catch (err) {
        console.error('Error fetching dashboard:', err);
        setDashError('Failed to fetch movies. Please check your API Key or network connection.');
      } finally {
        setDashLoading(false);
      }
    };

    loadDashboard();
  }, [hasKey]);

  const handleKeySetup = (e) => {
    e.preventDefault();
    if (keyInput.trim()) {
      setApiKey(keyInput.trim());
      setHasKey(true);
      window.location.reload();
    }
  };

  // 1. Setup API key Screen if no key set
  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-12">
        <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-rose-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl" />

          <div className="flex flex-col items-center text-center relative z-10">
            <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-500/20 mb-5">
              <Film className="w-10 h-10 text-rose-500" />
            </div>
            
            <h2 className="font-heading font-extrabold text-2xl text-white mb-2">TMDB API Key Required</h2>
            <p className="text-gray-400 text-sm mb-8">
              The TMDB API key is missing. Add your TMDB API key or bearer token below, or click the <span className="text-rose-400 font-semibold">Setup API Key</span> button in the top bar to load movies.
            </p>

            <form onSubmit={handleKeySetup} className="w-full text-left space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  TMDB API Key (v3) or Bearer Token (v4)
                </label>
                <input
                  type="password"
                  placeholder="Paste api_key here..."
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  className="w-full bg-gray-950 text-white border border-gray-800 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 rounded-2xl px-4 py-3.5 text-sm outline-none transition-all"
                  required
                />
              </div>

              <div className="flex items-start gap-2 bg-gray-950/60 border border-gray-800/80 p-3.5 rounded-xl text-xs text-gray-400">
                <Info className="w-4.5 h-4.5 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  Create a free TMDB account, visit your Account Settings, and select the 'API' option on the left menu to generate your key.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm rounded-2xl transition-all shadow-lg hover:shadow-rose-600/20 cursor-pointer"
              >
                Launch CineVerse
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-16">
      
      {/* 2. Search Results View (Takes over dashboard when query exists) */}
      {searchQuery ? (
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-6">
          <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-white mb-6 tracking-tight">
            Search Results for <span className="text-rose-500">"{searchQuery}"</span>
          </h2>
          <SearchResults searchQuery={searchQuery} />
        </div>
      ) : (
        /* 3. Dashboard Sliders View (Hero + Categories) */
        <>
          {/* Hero Banner */}
          {dashLoading ? (
            <div className="h-[60vh] md:h-[75vh] w-full bg-gray-950 flex items-center justify-center">
              <Loader />
            </div>
          ) : dashError ? (
            <div className="h-[50vh] w-full flex flex-col items-center justify-center px-4 text-center">
              <AlertTriangle className="w-12 h-12 text-rose-500 mb-4 animate-bounce" />
              <h2 className="text-xl font-bold text-white mb-2">Oops! Something went wrong</h2>
              <p className="text-gray-400 text-sm max-w-md mb-6">{dashError}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer"
              >
                Try Again
              </button>
            </div>
          ) : (
            heroMovie && (
              <div className="relative w-full h-[60vh] md:h-[75vh] bg-gray-950 overflow-hidden shadow-2xl">
                {/* Backdrop Image */}
                <div className="absolute inset-0">
                  <img
                    src={getImageUrl(heroMovie.backdrop_path, 'original')}
                    alt={heroMovie.title}
                    className="w-full h-full object-cover object-top opacity-50 md:opacity-40 animate-fade-in"
                  />
                  {/* Backdrop Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/90 via-[#030712]/30 to-transparent hidden md:block" />
                </div>

                {/* Hero Content */}
                <div className="absolute inset-0 flex flex-col justify-end px-4 md:px-12 pb-12 max-w-4xl z-10">
                  {/* Trending Badge */}
                  <span className="self-start px-3 py-1 bg-rose-600/90 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4 shadow-lg shadow-rose-600/30">
                    Trending Today
                  </span>
                  
                  {/* Title */}
                  <h1 className="font-heading font-black text-3xl md:text-5xl lg:text-6xl text-white mb-3 tracking-tight leading-tight line-clamp-2">
                    {heroMovie.title}
                  </h1>

                  {/* Rating / Meta */}
                  <div className="flex items-center gap-4 mb-4 text-sm font-semibold text-gray-300">
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-yellow-400" />
                      <span>{heroMovie.vote_average?.toFixed(1) || 'N/A'}</span>
                    </div>
                    <span>•</span>
                    <span>{heroMovie.release_date?.split('-')[0] || 'N/A'}</span>
                    <span>•</span>
                    <span className="uppercase text-xs bg-gray-800 px-2 py-0.5 rounded border border-gray-700/80">
                      {heroMovie.original_language}
                    </span>
                  </div>

                  {/* Description Overview */}
                  <p className="text-gray-300 text-sm md:text-base mb-8 max-w-2xl line-clamp-3 leading-relaxed">
                    {heroMovie.overview}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4">
                    <Link
                      to={`/movie/${heroMovie.id}`}
                      className="flex items-center gap-2 px-6 py-3.5 bg-white text-gray-950 font-bold rounded-xl hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-xl cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current shrink-0" />
                      <span>View Details</span>
                    </Link>
                  </div>
                </div>
              </div>
            )
          )}

          {/* Slider Categories */}
          {!dashLoading && !dashError && (
            <div className="flex flex-col space-y-2 max-w-7xl mx-auto w-full mt-6">
              <MovieSlider title="Trending Movies" movies={trending} />
              <MovieSlider title="Popular Movies" movies={popular} />
              <MovieSlider title="Top Rated Movies" movies={topRated} />
              <MovieSlider title="Upcoming Movies" movies={upcoming} />
            </div>
          )}
        </>
      )}

    </div>
  );
}

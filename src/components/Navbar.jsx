import React, { useState } from 'react';
import { NavLink, Link, useSearchParams } from 'react-router-dom';
import { Film, Heart, Home, Key, X, Info } from 'lucide-react';
import { getApiKey, setApiKey, hasValidApiKey } from '../services/api';
import SearchBar from './SearchBar';

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [keyInput, setKeyInput] = useState(getApiKey());
  const [isValid, setIsValid] = useState(hasValidApiKey());
  
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const handleSearch = (query) => {
    if (query.trim()) {
      setSearchParams({ search: query });
    } else {
      const params = new URLSearchParams(searchParams);
      params.delete('search');
      setSearchParams(params);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) return;
    setApiKey(trimmed);
    setIsValid(hasValidApiKey());
    setIsModalOpen(false);
    window.location.reload();
  };

  return (
    <>
      <nav className="sticky top-0 z-40 w-full glass border-b border-gray-800/60 px-4 md:px-8 py-3 md:py-4 flex flex-col md:flex-row items-center gap-4 justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <Film className="w-7 h-7 md:w-8 h-8 text-rose-500 transition-transform group-hover:rotate-12 duration-300" />
          <span className="font-heading font-extrabold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-rose-500 via-red-500 to-indigo-500 bg-clip-text text-transparent">
            CineVerse
          </span>
        </Link>

        {/* Global Search Bar in Navbar */}
        {isValid && (
          <div className="w-full max-w-sm md:mx-4 shrink-0">
            <SearchBar onSearch={handleSearch} value={searchQuery} />
          </div>
        )}

        {/* Navigation Links */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isActive ? 'text-rose-500' : 'text-gray-300 hover:text-white'
              }`
            }
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isActive ? 'text-rose-500' : 'text-gray-300 hover:text-white'
              }`
            }
          >
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">Favorites</span>
          </NavLink>

          {/* Key / Settings Status Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 cursor-pointer ${
              isValid
                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30 hover:bg-emerald-950/80'
                : 'bg-rose-950/40 text-rose-400 border-rose-500/30 hover:bg-rose-950/80 animate-pulse'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>{isValid ? 'API Key Set' : 'Setup API Key'}</span>
          </button>
        </div>
      </nav>

      {/* Settings Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-heading font-bold text-white mb-2 flex items-center gap-2">
              <Key className="w-5 h-5 text-rose-500" />
              TMDB API Setup
            </h3>
            
            <p className="text-sm text-gray-400 mb-6">
              Enter your TMDB API Key (v3) or Read Access Token (v4) to load movie data. Your key is stored locally on your browser.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  API Key or Bearer Token
                </label>
                <input
                  type="password"
                  placeholder="Paste key here..."
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  className="w-full bg-gray-950 text-white border border-gray-800 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 rounded-xl px-4 py-3 text-sm outline-none transition-all"
                  required
                />
              </div>

              <div className="flex items-start gap-2 bg-gray-950/50 border border-gray-800/80 p-3 rounded-lg text-xs text-gray-400">
                <Info className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  Don't have a key? Sign up at{' '}
                  <a
                    href="https://www.themoviedb.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-rose-400 hover:underline"
                  >
                    themoviedb.org
                  </a>{' '}
                  to obtain your API key from settings.
                </span>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm px-5 py-2 rounded-xl transition-all shadow-lg hover:shadow-rose-600/20 cursor-pointer"
                >
                  Save & Reload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

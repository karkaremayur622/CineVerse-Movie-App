import React from 'react';
import { Film } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-gray-950 border-t border-gray-900/60 py-10 px-4 md:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Logo and Title */}
        <div className="flex items-center gap-2">
          <Film className="w-6 h-6 text-rose-500" />
          <span className="font-heading font-extrabold text-xl tracking-tight bg-gradient-to-r from-rose-500 to-indigo-500 bg-clip-text text-transparent">
            CineVerse
          </span>
        </div>

        {/* TMDB attribution */}
        <p className="text-xs text-gray-500 text-center max-w-md md:text-left">
          This product uses the TMDB API but is not endorsed or certified by TMDB. 
          All movie posters, titles, and metadata are provided by TMDB.
        </p>

        {/* Copy note */}
        <div className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} CineVerse. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

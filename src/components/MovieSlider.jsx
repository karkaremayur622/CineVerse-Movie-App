import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

export default function MovieSlider({ title, movies }) {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      sliderRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="relative group px-4 md:px-8 my-10">
      {/* Category Heading */}
      <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-5 pl-3 border-l-4 border-rose-500 tracking-wide">
        {title}
      </h3>

      {/* Slider Viewport Wrap */}
      <div className="relative">
        
        {/* Navigation Chevron Left */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-gray-950/80 border border-gray-800 text-gray-300 hover:text-white hover:bg-gray-950 hover:scale-105 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl cursor-pointer hidden md:flex items-center justify-center -ml-4"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Navigation Chevron Right */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-gray-950/80 border border-gray-800 text-gray-300 hover:text-white hover:bg-gray-950 hover:scale-105 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl cursor-pointer hidden md:flex items-center justify-center -mr-4"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Scroll Row */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto overflow-y-hidden py-3 no-scrollbar custom-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="w-[150px] sm:w-[180px] md:w-[200px] shrink-0 snap-start"
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

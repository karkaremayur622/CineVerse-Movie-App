import React from 'react';

export default function Loader({ skeleton = false, count = 6 }) {
  if (skeleton) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 px-4 md:px-8">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="animate-pulse flex flex-col space-y-3">
            <div className="bg-gray-800/50 rounded-2xl aspect-[2/3] w-full" />
            <div className="h-4 bg-gray-800/50 rounded-md w-3/4" />
            <div className="h-3 bg-gray-800/50 rounded-md w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-4">
      <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-400 text-sm font-medium tracking-wide">Loading movie content...</p>
    </div>
  );
}

'use client';

import { useState } from 'react';

export default function ServiceCard({ service }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <article
      className="relative w-full min-h-[280px] cursor-pointer"
      onClick={handleClick}
      onMouseEnter={() => {
        // Only auto-flip on desktop
        if (window.innerWidth >= 768) {
          setIsFlipped(true);
        }
      }}
      onMouseLeave={() => {
        // Only auto-unflip on desktop
        if (window.innerWidth >= 768) {
          setIsFlipped(false);
        }
      }}
    >
      {/* Mobile: Stacked layout with fade transition */}
      <div className="md:hidden">
        <div
          className={`transition-all duration-300 ease-in-out ${
            isFlipped ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100 h-auto'
          }`}
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-lg border border-blue-200 min-h-[280px] flex flex-col justify-center items-center">
            <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{service.title}</h3>
            <p className="text-blue-600 text-base font-semibold text-center">Tap to learn more →</p>
          </div>
        </div>
        
        <div
          className={`transition-all duration-300 ease-in-out ${
            isFlipped ? 'opacity-100 h-auto' : 'opacity-0 h-0 overflow-hidden'
          }`}
        >
          <div className="bg-white rounded-xl p-6 shadow-lg border border-blue-100 min-h-[280px] flex items-center relative">
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-lg"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
              aria-label="Close details"
            >
              ✕
            </button>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-700 text-base leading-relaxed">{service.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: 3D flip (unchanged) */}
      <div className="hidden md:block relative w-full h-full" style={{ perspective: '1000px' }}>
        <div
          className="relative w-full h-full transition-transform duration-700"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}
        >
          {/* Front */}
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg border border-blue-200" 
            style={{ backfaceVisibility: 'hidden' }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{service.title}</h3>
            <p className="text-blue-600 text-lg font-semibold mt-4">Hover or click to learn more →</p>
          </div>

          {/* Back */}
          <div 
            className="absolute inset-0 flex items-center justify-center bg-white rounded-2xl p-8 shadow-lg border border-blue-100" 
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{service.description}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
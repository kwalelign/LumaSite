'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import clinicConfig from '@/config/clinicConfig';

export default function TestimonialCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef(null);

  const duplicatedTestimonials = [
    ...clinicConfig.testimonials,
    ...clinicConfig.testimonials,
    ...clinicConfig.testimonials
  ];

  // Simple touch/mouse handlers - pause on press, resume on release
  const handlePauseStart = () => setIsPaused(true);
  const handlePauseEnd = () => setIsPaused(false);

  return (
    <section
      className="py-12 sm:py-16 md:py-24 bg-blue-50 overflow-hidden w-full"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <header className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 id="testimonials-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Patient Testimonials
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-blue-600 rounded-full mx-auto my-3 sm:my-4" aria-hidden="true" />
          <p className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Hear from our patients about their experiences with {clinicConfig.name}
          </p>
        </header>

        <div
          ref={carouselRef}
          className="relative overflow-hidden"
          onMouseEnter={handlePauseStart}
          onMouseLeave={handlePauseEnd}
          onTouchStart={handlePauseStart}
          onTouchEnd={handlePauseEnd}
          onTouchCancel={handlePauseEnd}
          onMouseDown={handlePauseStart}
          onMouseUp={handlePauseEnd}
          role="region"
          aria-label="Patient testimonials carousel"
        >
          <div
            className="flex gap-4 sm:gap-6 md:gap-8 animate-infinite-scroll"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${index}`}
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col gap-3 sm:gap-4 flex-shrink-0 shadow-sm border border-gray-200"
                style={{
                  // Mobile: Taller & narrower; Desktop: Wider & shorter
                  width: 'min(280px, calc(100vw - 3rem))',
                  minHeight: '280px'
                }}
                itemScope
                itemType="https://schema.org/Review"
              >
                <div className="flex gap-3 sm:gap-4 items-center">
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={`${testimonial.name}, ${testimonial.title}`}
                      className="rounded-full object-cover"
                      fill
                      sizes="(max-width: 640px) 40px, 48px"
                      itemProp="image"
                    />
                  </div>
                  <div itemProp="author" itemScope itemType="https://schema.org/Person">
                    <p className="font-semibold text-gray-900 text-sm sm:text-base" itemProp="name">
                      {testimonial.name}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600" itemProp="jobTitle">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
                <blockquote className="text-gray-700 text-sm sm:text-base leading-relaxed flex-grow" itemProp="reviewBody">
                  <p>&quot;{testimonial.text}&quot;</p>
                </blockquote>
              </article>
            ))}
          </div>

          {/* Gradient overlays */}
          <div className="hidden sm:block absolute top-0 left-0 w-16 sm:w-20 md:w-24 h-full bg-gradient-to-r from-blue-50 via-blue-50 to-transparent z-10 pointer-events-none" aria-hidden="true" />
          <div className="hidden sm:block absolute top-0 right-0 w-16 sm:w-20 md:w-24 h-full bg-gradient-to-l from-blue-50 via-blue-50 to-transparent z-10 pointer-events-none" aria-hidden="true" />
        </div>

        {/* Simplified instructions */}
        <div className="text-center mt-6 text-gray-600 text-sm">
          <p>Hold to pause</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes infinite-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }

        .animate-infinite-scroll {
          animation: infinite-scroll 30s linear infinite;
          width: max-content;
        }

        @media (max-width: 768px) {
          .animate-infinite-scroll {
            animation-duration: 25s;
          }
        }
      `}</style>
    </section>
  );
}
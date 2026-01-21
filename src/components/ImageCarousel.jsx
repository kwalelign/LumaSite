'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import clinicConfig from '@/config/clinicConfig';

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clinicConfig.carouselImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const imageDescriptions = [
    "Medical consultation at Diabetes & Endocrinology Associates clinic",
    "Patient care services at our endocrinology practice",
    "Modern diabetes treatment facility in Rhode Island"
  ];

  return (
    <div className="relative w-full h-full flex justify-center items-center overflow-hidden rounded-2xl">
      {clinicConfig.carouselImages.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt={imageDescriptions[i] || `Clinic image ${i + 1}`}
          fill
          className={`absolute inset-0 object-cover transition-opacity duration-700 ${
            i === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          priority={i === 0}
        />
      ))}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Showing image {currentIndex + 1} of {clinicConfig.carouselImages.length}
      </div>
    </div>
  );
}

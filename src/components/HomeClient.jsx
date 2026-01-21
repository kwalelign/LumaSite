'use client';

import ImageCarousel from './ImageCarousel';
import TestimonialCarousel from './TestimonialCarousel';
import ServiceCard from './ServiceCard';
import clinicConfig from '@/config/clinicConfig';
import { useRef } from 'react';

export default function HomeClient() {
  const placeholderRef = useRef(null);

  const handleImageLoad = () => {
    if (placeholderRef.current) {
      placeholderRef.current.style.opacity = '0';
      placeholderRef.current.style.transition = 'opacity 0.5s ease';
    }
  };

  return (
    <main className="w-full">
      {/* Hero Section - MOBILE OPTIMIZED */}
      <header className="relative h-[500px] sm:h-[600px] md:h-[700px] lg:h-[850px] w-full">
        <div
          ref={placeholderRef}
          className="absolute inset-0 bg-gray-200 z-10"
          style={{
            backgroundImage: `url('${clinicConfig.branding.heroImage}?width=20&quality=30')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(5px)'
          }}
        />

        <ImageCarousel onImageLoad={handleImageLoad} />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-30" />
        
        {/* Hero Content - RESPONSIVE */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 lg:px-24 gap-4 sm:gap-6 md:gap-8 z-40">
          <h1 className="text-white text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center tracking-tight leading-tight max-w-5xl">
            Welcome to {clinicConfig.name}
          </h1>
          <a
            href="#services"
            className="bg-white text-gray-900 font-medium px-4 py-2 sm:px-6 sm:py-3 rounded-lg text-sm sm:text-base md:text-lg shadow-md hover:shadow-xl transition-shadow duration-300 no-underline"
            aria-label="Learn more about our services"
          >
            Learn More About Our Services
          </a>
        </div>
      </header>

      {/* About Section - MOBILE OPTIMIZED */}
      <section className="w-full bg-blue-50 py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8" id="about" aria-labelledby="about-heading">
        <div className="max-w-5xl mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20">
          <header className="flex flex-col items-center gap-4 sm:gap-6 text-center">
            <h2 id="about-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              About Our Practice
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-blue-600 rounded-full" aria-hidden="true" />
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed px-4">
              For over {new Date().getFullYear() - clinicConfig.foundedYear} years, {clinicConfig.name} has provided
              compassionate, evidence-based care to patients throughout Rhode Island and Massachusetts.
            </p>
          </header>

          {/* Image + Content - STACKS ON MOBILE */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-[320px] rounded-2xl shadow-md overflow-hidden">
              <ImageCarousel />
            </div>

            <article className="w-full md:w-1/2 flex flex-col gap-3 sm:gap-4 px-4 md:px-0">
              <h3 className="text-xl sm:text-2xl font-semibold text-black">
                Personalized, Evidence-Based Care
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Our providers combine decades of clinical experience with the latest
                research to create individualized treatment plans that evolve with
                each patient&apos;s needs.
              </p>
            </article>
          </div>

          {/* Stats - RESPONSIVE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-10 text-center px-4" role="list">
            <div role="listitem" className="flex flex-col items-center gap-2">
              <p className="text-2xl sm:text-3xl font-bold text-blue-700">
                {new Date().getFullYear() - clinicConfig.foundedYear}+ Years
              </p>
              <p className="text-sm sm:text-base text-gray-700">Serving New England</p>
            </div>
            <div role="listitem" className="flex flex-col items-center gap-2">
              <p className="text-2xl sm:text-3xl font-bold text-blue-700">Board Certified</p>
              <p className="text-sm sm:text-base text-gray-700">Expert Providers</p>
            </div>
            <div role="listitem" className="flex flex-col items-center gap-2">
              <p className="text-2xl sm:text-3xl font-bold text-blue-700">Patient First</p>
              <p className="text-sm sm:text-base text-gray-700">Personalized Care</p>
            </div>
          </div>

          {/* Value Cards - RESPONSIVE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 px-4 md:px-0" role="list">
            {clinicConfig.values.map((value) => (
              <article
                key={value.title}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
                role="listitem"
              >
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  <span aria-hidden="true" className="mr-2">{value.icon}</span> {value.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - MOBILE OPTIMIZED */}
      <section className="w-full bg-white py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8" id="services">
        <div className="max-w-6xl mx-auto flex flex-col gap-8 sm:gap-10 md:gap-12">
          <header className="flex flex-col gap-3 sm:gap-4 items-center text-center px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Our Available Services
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-blue-600 rounded-full" aria-hidden="true" />
          </header>

          {/* Service Cards - RESPONSIVE LAYOUT */}
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 w-full">
            <div className="w-full md:w-1/2 flex flex-col gap-6 sm:gap-8">
              {clinicConfig.services.slice(0, 2).map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>

            <div className="w-full md:w-1/2 flex flex-col gap-6 sm:gap-8 md:pt-0 lg:pt-16">
              {clinicConfig.services.slice(2, 4).map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel />
    </main>
  );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import clinicConfig from '@/config/clinicConfig';

export default function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [guideDropdownOpen, setGuideDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
        setMobileMenuOpen(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setGuideDropdownOpen(false);
  }, [pathname]);

  const isAboutActive = ['/providers', '/about-us', '/services'].includes(pathname);
  const isGuideActive = ['/newpatientguide', '/diabetesinfo', '/faqs'].includes(pathname);

  return (
    <>
      <nav className={`bg-white shadow-md fixed w-full z-50 top-0 left-0 transition-transform duration-300 ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>
            <Image 
              src={clinicConfig.branding.logoPath} 
              alt={`${clinicConfig.name} Logo`} 
              width={80} 
              height={48}
              className="w-20 sm:w-24 md:w-28 h-auto"
              priority 
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/" className={`${pathname === '/' ? 'text-blue-600 font-semibold' : 'text-gray-700'} hover:text-blue-600 transition-colors text-base font-medium`}>
              Home
            </Link>

            {/* About Dropdown */}
            <div className="relative" onMouseEnter={() => setAboutDropdownOpen(true)} onMouseLeave={() => setAboutDropdownOpen(false)}>
              <div className={`flex items-center gap-1 cursor-pointer ${isAboutActive ? 'text-blue-600 font-semibold' : 'text-gray-700'} hover:text-blue-600 transition-colors text-base font-medium`}>
                About
                <svg className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden transition-all duration-300 z-50 ${aboutDropdownOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 py-0'}`}>
                <Link href="/providers" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm">Providers</Link>
                <Link href="/about-us" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm">About Us</Link>
                <Link href="/services" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm">Services</Link>
              </div>
            </div>

            {/* Patient Guide Dropdown */}
            <div className="relative" onMouseEnter={() => setGuideDropdownOpen(true)} onMouseLeave={() => setGuideDropdownOpen(false)}>
              <div className={`flex items-center gap-1 cursor-pointer ${isGuideActive ? 'text-blue-600 font-semibold' : 'text-gray-700'} hover:text-blue-600 transition-colors text-base font-medium`}>
                Patient Guide
                <svg className={`w-4 h-4 transition-transform ${guideDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden transition-all duration-300 z-50 ${guideDropdownOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 py-0'}`}>
                <Link href="/newpatientguide" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm">New Patient Forms</Link>
                <Link href="/diabetesinfo" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm">Newsletters</Link>
                <Link href="/faqs" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm">FAQs</Link>
              </div>
            </div>

            <Link href="/contact" className={`${pathname === '/contact' ? 'text-blue-600 font-semibold' : 'text-gray-700'} hover:text-blue-600 transition-colors text-base font-medium`}>
              Contact
            </Link>

            <Link href="/insuranceinfolinks" className={`${pathname === '/insuranceinfolinks' ? 'text-blue-600 font-semibold' : 'text-gray-700'} hover:text-blue-600 transition-colors text-base font-medium`}>
              Insurance
            </Link>
          </div>

          {/* Mobile Hamburger Button - Transparent background */}
          <button
            className="lg:hidden p-2 hover:text-blue-600 focus:outline-none transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`w-6 h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu - White background like desktop dropdowns */}
      {mobileMenuOpen && (
        <>
          {/* Semi-transparent backdrop - LIGHT GRAY instead of black */}
          <div 
            className="lg:hidden fixed inset-0 bg-gray-500/20 backdrop-blur-sm z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          
          {/* Slide-in Menu - WHITE like desktop dropdowns */}
          <div 
            className="lg:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 overflow-y-auto"
          >
            {/* Menu Header with Close Button */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Menu</h3>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:text-blue-600 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col h-full pt-4 pb-6 px-4">
              <div className="space-y-1">
                <Link 
                  href="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base transition-colors ${
                    pathname === '/' 
                      ? 'text-blue-600 font-semibold bg-blue-50' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Home
                </Link>

                {/* About Dropdown - Matching desktop style */}
                <div className="relative">
                  <button 
                    onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-base transition-colors ${
                      isAboutActive 
                        ? 'text-blue-600 font-semibold bg-blue-50' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>About</span>
                    <svg className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {aboutDropdownOpen && (
                    <div className="ml-4 mt-1 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                      <Link 
                        href="/providers" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100 last:border-b-0"
                      >
                        Providers
                      </Link>
                      <Link 
                        href="/about-us" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100 last:border-b-0"
                      >
                        About Us
                      </Link>
                      <Link 
                        href="/services" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        Services
                      </Link>
                    </div>
                  )}
                </div>

                {/* Patient Guide Dropdown - Matching desktop style */}
                <div className="relative">
                  <button 
                    onClick={() => setGuideDropdownOpen(!guideDropdownOpen)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-base transition-colors ${
                      isGuideActive 
                        ? 'text-blue-600 font-semibold bg-blue-50' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>Patient Guide</span>
                    <svg className={`w-4 h-4 transition-transform ${guideDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {guideDropdownOpen && (
                    <div className="ml-4 mt-1 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                      <Link 
                        href="/newpatientguide" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100"
                      >
                        New Patient Forms
                      </Link>
                      <Link 
                        href="/diabetesinfo" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100"
                      >
                        Newsletters
                      </Link>
                      <Link 
                        href="/faqs" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        FAQs
                      </Link>
                    </div>
                  )}
                </div>

                <Link 
                  href="/contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base transition-colors ${
                    pathname === '/contact' 
                      ? 'text-blue-600 font-semibold bg-blue-50' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Contact
                </Link>

                <Link 
                  href="/insuranceinfolinks" 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base transition-colors ${
                    pathname === '/insuranceinfolinks' 
                      ? 'text-blue-600 font-semibold bg-blue-50' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Insurance & Links
                </Link>
              </div>

              {/* Quick Contact - Matching the style */}
              <div className="mt-auto pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3 font-medium">Quick Contact</p>
                <a 
                  href={`tel:${clinicConfig.contact.mainPhone.replace(/\D/g, '')}`} 
                  className="text-blue-600 font-bold text-lg block mb-2 hover:text-blue-700 transition-colors"
                >
                  {clinicConfig.contact.mainPhone}
                </a>
                <p className="text-sm text-gray-600">{clinicConfig.contact.hours}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
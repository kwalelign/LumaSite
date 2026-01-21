import Link from 'next/link';
import Image from 'next/image';
import clinicConfig from '@/config/clinicConfig';

export default function Footer() {
  const quickLinks = [
    { text: "New Patients", href: "/newpatientguide" },
    { text: "Insurance", href: "/insuranceinfolinks" },
    { text: "Contact Us", href: "/contact" }
  ];

  return (
    <footer className="relative w-full bg-[#0B1F3A] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20">
        {/* MOBILE: STACK, TABLET+: GRID */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 sm:gap-10 md:gap-12">
          
          {/* Logo & Description */}
          <div className="flex flex-col items-start space-y-4 sm:space-y-6 lg:w-1/3">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">{clinicConfig.name}</h2>
            <Image 
              src={clinicConfig.branding.logoPath} 
              alt={`${clinicConfig.name} Logo`} 
              width={200} 
              height={80} 
              className="object-contain w-48 sm:w-56" 
            />
            <p className="text-xs sm:text-sm text-white/70">
              Board-certified endocrinologists providing comprehensive diabetes and hormonal disorder care for over 30 years.
            </p>
          </div>

          {/* Locations */}
          <div className="lg:w-1/3">
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-white">
                Our Locations
            </h3>

            {/* Addresses side-by-side */}
            <div className="flex gap-26 text-xs sm:text-sm text-white/70">
                {clinicConfig.locations.map((location) => (
                <address key={location.name} className="not-italic">
                    <p className="font-semibold text-white mb-1 text-sm sm:text-base">
                    {location.name}
                    </p>
                    <p>{location.address}</p>
                    <p>{location.city}, {location.state}</p>
                </address>
                ))}
            </div>

            {/* Main number stays below */}
            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/20">
                <p className="font-semibold text-white text-sm sm:text-base mb-1 sm:mb-2">
                Main Number
                </p>
                <a
                href={`tel:${clinicConfig.contact.mainPhone.replace(/\D/g, '')}`}
                className="text-base sm:text-lg font-bold text-white hover:text-blue-300 transition-colors"
                >
                {clinicConfig.contact.mainPhone}
                </a>
            </div>
            </div>

          {/* Hours & Links */}
          <div className="lg:w-1/3 space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-white">Office Hours</h3>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-white/70">
                <li className="flex justify-between gap-2 sm:gap-4">
                  <span>Mon - Tue</span>
                  <span className="text-white/90 text-right">8:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between gap-2 sm:gap-4">
                  <span>Wednesday</span>
                  <span className="text-white/90 text-right">8:00 AM - 12:00 PM</span>
                </li>
                <li className="flex justify-between gap-2 sm:gap-4">
                  <span>Thu - Fri</span>
                  <span className="text-white/90 text-right">8:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between gap-2 sm:gap-4">
                  <span>Sat - Sun</span>
                  <span className="text-white/90 text-right">Closed</span>
                </li>
              </ul>
            </div>

            <nav>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-white">Quick Links</h3>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                {quickLinks.map((link) => (
                  <li key={link.text}>
                    <Link href={link.href} className="text-white/70 hover:text-white transition-colors">
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 mt-8 sm:mt-12 md:mt-16 pt-4 sm:pt-6 text-xs sm:text-sm text-white/60 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {clinicConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
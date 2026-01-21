'use client';

import { useState, useEffect } from 'react';
import clinicConfig from '@/config/clinicConfig';

function LocationCard({ location }) {
  return (
    <article className="bg-white rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col gap-6">
      <div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">{location.name}</h3>
        <address className="text-gray-700 leading-relaxed not-italic">
          {location.address}<br />
          {location.city}, {location.state} {location.zip}
        </address>
        <p className="mt-3">
          <span className="text-gray-600 text-sm">Main Number:</span><br />
          <a href={`tel:${location.phone.replace(/\D/g, '')}`} className="text-blue-600 hover:text-blue-700 font-semibold text-lg">
            {location.phone}
          </a>
        </p>
      </div>

      <div className="w-full h-[260px] rounded-xl overflow-hidden border border-gray-200">
        <iframe src={location.mapUrl} className="w-full h-full border-0" loading="lazy" title={`Map of ${location.name}`} />
      </div>
    </article>
  );
}

function OfficeHours() {
  const [currentDay, setCurrentDay] = useState(0);

  useEffect(() => {
    setCurrentDay(new Date().getDay());
  }, []);

  return (
    <section className="bg-white rounded-2xl shadow-md border border-gray-200 p-8">
      <h3 className="text-2xl font-semibold text-gray-900 mb-6">Office Hours</h3>
      <ul className="space-y-3 text-gray-700 text-lg">
        {clinicConfig.hours.map(({ day, time, dayIndex }) => {
          const isToday = dayIndex === currentDay;
          const isClosed = time === 'Closed';
          return (
            <li key={day} className={`flex justify-between ${isToday && !isClosed ? 'font-medium text-blue-700 bg-blue-50 px-3 py-2 rounded-lg' : ''} ${isClosed ? 'text-gray-400' : ''}`}>
              <span>{day}{isToday && !isClosed && ' (Today)'}</span>
              <time>{time}</time>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ContactDirectory() {
  return (
    <section className="bg-white rounded-2xl shadow-md border border-gray-200 p-8">
      <h3 className="text-2xl font-semibold text-gray-900 mb-6">Contact Directory</h3>
      <ul className="space-y-4">
        {clinicConfig.departments.map((contact, index) => (
          <li key={index} className={`flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 ${contact.primary ? 'pb-4 border-b-2 border-blue-200' : 'pb-3 border-b border-gray-200 last:border-0'}`}>
            <span className={`${contact.primary ? 'font-semibold text-lg text-gray-900' : 'text-gray-700'}`}>{contact.title}</span>
            <a href={`tel:${contact.phone.replace(/\D/g, '').slice(0, 10)}`} className={`${contact.primary ? 'text-blue-600 hover:text-blue-700 font-bold text-lg' : 'text-blue-600 hover:text-blue-700'} transition-colors`}>
              {contact.phone}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-gray-500 mt-6 pt-4 border-t border-gray-200">
        * For urgent medical concerns, please call our main number or visit the nearest emergency room.
      </p>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main className="w-full bg-gray-50 py-28 px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-20">
        <header className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Contact & Locations</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full" />
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl leading-relaxed">
            Find our office locations, hours of operation, and get in touch with our endocrinology team.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {clinicConfig.locations.map((location) => (
            <LocationCard key={location.name} location={location} />
          ))}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <OfficeHours />
          <ContactDirectory />
        </div>
      </div>
    </main>
  );
}

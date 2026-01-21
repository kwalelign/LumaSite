import clinicConfig from '@/config/clinicConfig';

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": clinicConfig.name,
    "image": `https://yourdomain.com${clinicConfig.branding.logoPath}`,
    "telephone": clinicConfig.contact.mainPhone,
    "email": clinicConfig.contact.email,
    "url": "https://yourdomain.com",
    "address": clinicConfig.locations.map(loc => ({
      "@type": "PostalAddress",
      "streetAddress": loc.address,
      "addressLocality": loc.city,
      "addressRegion": loc.state,
      "postalCode": loc.zip,
      "addressCountry": "US"
    })),
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "16:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Wednesday",
        "opens": "08:00",
        "closes": "12:00"
      }
    ],
    "medicalSpecialty": "Endocrinology",
    "priceRange": "$$",
    "foundingDate": clinicConfig.foundedYear.toString(),
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "41.8240", // Update with actual coordinates
      "longitude": "-71.4128"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
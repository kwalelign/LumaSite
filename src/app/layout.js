import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import clinicConfig from '@/config/clinicConfig'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
})

export const metadata = {
  metadataBase: new URL('https://yourdomain.com'), // CHANGE THIS
  title: {
    default: `${clinicConfig.name} | Rhode Island & Massachusetts Endocrinology`,
    template: `%s | ${clinicConfig.name}`
  },
  description: `Board-certified endocrinologists providing expert diabetes care, thyroid treatment, and hormone disorder management in Rhode Island and Massachusetts. Serving patients since ${clinicConfig.foundedYear}.`,
  keywords: ['endocrinology', 'diabetes care', 'Rhode Island', 'Massachusetts', 'thyroid treatment', 'Providence endocrinologist', 'hormone disorders'],
  authors: [{ name: clinicConfig.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourdomain.com',
    title: clinicConfig.name,
    description: 'Expert endocrinology and diabetes care in Rhode Island',
    siteName: clinicConfig.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: clinicConfig.name,
    description: 'Expert endocrinology and diabetes care in Rhode Island',
  },
  verification: {
    google: 'your-google-verification-code', // Add from Search Console
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans">
        <GoogleAnalytics GA_MEASUREMENT_ID="G-XXXXXXXXXX" />
        <Navbar />
        <div className="pt-16">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}

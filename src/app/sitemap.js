import clinicConfig from '@/config/clinicConfig'
//export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = 'https://yourdomain.com' // CHANGE THIS

  const routes = [
    '',
    '/about-us',
    '/providers',
    '/services',
    '/contact',
    '/faqs',
    '/newpatientguide',
    '/diabetesinfo',
    '/insuranceinfolinks',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }))

  return routes
}
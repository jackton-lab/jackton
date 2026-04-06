import { MetadataRoute } from 'next';

/**
 * Konfigurasi Robots.txt untuk optimasi SEO nasional.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://jackton.com';

  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/feed', '/developer'],
      disallow: ['/dashboard', '/api', '/login', '/register', '/compare'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

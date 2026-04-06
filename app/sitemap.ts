import { MetadataRoute } from 'next';
import { mockProperties } from '@/services/feed/mockData';
import { mockDevelopers } from '@/services/developer/getDeveloper';

/**
 * Peta Situs Dinamis untuk Indeksasi SEO Google.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://jackton.com';

  const propertyEntries = mockProperties.map((p) => ({
    url: `${baseUrl}/feed/${p.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const developerEntries = mockDevelopers.map((d) => ({
    url: `${baseUrl}/developer/${d.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/feed`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...propertyEntries,
    ...developerEntries,
  ];
}

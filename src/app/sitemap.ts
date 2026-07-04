import type { MetadataRoute } from 'next';

const locales = ['en', 'es', 'pt'];
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://horoscopo.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/en`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${baseUrl}/es`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${baseUrl}/pt`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
  ];
  pages.push({ url: `${baseUrl}/en/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 });
  pages.push({ url: `${baseUrl}/es/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 });
  pages.push({ url: `${baseUrl}/pt/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 });
  pages.push({ url: `${baseUrl}/en/privacy`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 });
  pages.push({ url: `${baseUrl}/es/privacy`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 });
  pages.push({ url: `${baseUrl}/pt/privacy`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 });
  return pages;
}

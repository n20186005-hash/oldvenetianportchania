import type { MetadataRoute } from 'next';
import { places } from '@/data/nearby';

const baseUrl = 'https://www.oldvenetianportchania.com';
const locales = ['zh', 'en', 'el', 'de', 'fr'] as const;
// Content dates are set explicitly so rebuilds do not change the sitemap.
const legalPagesLastModified = new Date('2026-09-01');
const harbourGuideLastModified = new Date('2026-12-17');

const paths = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings', '/nearby', ...places.map(({ slug }) => `/nearby/${slug}`)];

function languagesFor(path: string): Record<string, string> {
  const languages: Record<string, string> = { 'x-default': `${baseUrl}/en${path}` };
  for (const locale of locales) {
    languages[locale === 'zh' ? 'zh-CN' : locale] = `${baseUrl}/${locale}${path}`;
  }
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of paths) {
      const url = `${baseUrl}/${locale}${path}`;
      const lastModified = path === '' || path === '/nearby/lighthouse'
        ? harbourGuideLastModified
        : path.startsWith('/nearby') ? undefined : legalPagesLastModified;
      entries.push({
        url,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.5,
        alternates: {
          languages: languagesFor(path),
        },
      });
    }
  }

  return entries;
}

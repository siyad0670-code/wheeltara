import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { WHEELS } from '@/data/wheels';

export const dynamic = 'force-static';

const SITE_URL = 'https://wheeltara.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    '',
    '/about',
    '/privacy',
    '/terms',
    '/contact',
    ...WHEELS.map((w) => `/wheel/${w.slug}`),
  ];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}/`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1.0 : path.startsWith('/wheel/') ? 0.8 : 0.5,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((alt) => [alt, `${SITE_URL}/${alt}${path}/`])
          ),
          'x-default': `${SITE_URL}/en${path}/`,
        },
      },
    }))
  );
}
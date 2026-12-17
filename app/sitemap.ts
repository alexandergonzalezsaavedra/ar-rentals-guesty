import type { MetadataRoute } from 'next';
import { listBuildings, listProperties } from '@/lib/catalog';
import { propertyPath } from '@/lib/properties';
import { SITE_URL } from '@/lib/site';

// The catalog comes from lib/data/edificios.json, so the sitemap changes when
// that file does (on the next deploy). Rebuilt at most once an hour.
export const revalidate = 3600;

/** Photos listed per unit, so search engines can show them in image results. */
const MAX_IMAGES_PER_PAGE = 10;

/** Image URLs must be absolute; local ones (/edificios/…) get the site's address. */
const absolute = (url: string) => (url.startsWith('/') ? `${SITE_URL}${url}` : url);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/alojamiento`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/edificios`, changeFrequency: 'weekly', priority: 0.8 },
    ...listBuildings().map(({ path, image }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      images: image ? [absolute(image)] : [],
    })),
    { url: `${SITE_URL}/lugares-turisticos`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/destinos`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/nosotros`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/servicios`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/terminos-y-condiciones`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  try {
    for (const property of await listProperties()) {
      pages.push({
        url: `${SITE_URL}${propertyPath(property)}`,
        changeFrequency: 'weekly',
        priority: 0.8,
        images: property.pictures.slice(0, MAX_IMAGES_PER_PAGE).map((picture) => absolute(picture.url)),
      });
    }
  } catch (error) {
    // Without the catalog the static pages are still worth listing.
    console.error('sitemap: failed to load properties', error);
  }

  return pages;
}

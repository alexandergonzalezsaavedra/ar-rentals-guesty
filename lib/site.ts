// Public identity of the site, shared by metadata, Open Graph and structured data.
// Social networks and search engines need absolute URLs, so everything that
// points at the site is built from SITE_URL.
//
// Taken from NEXT_PUBLIC_SITE_URL if set, else from Netlify's URL (the site's
// main address: rediseno-ar-rentals.netlify.app today, vaivencol.com once the
// domain points to it), else the production domain.
export const PRODUCTION_URL = 'https://vaivencol.com';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || PRODUCTION_URL).replace(/\/$/, '');

/**
 * Only the production domain is indexed: a test or preview copy (netlify.app)
 * stays out of search results, so it never competes with the real site.
 * Set NEXT_PUBLIC_ALLOW_INDEXING=true to index another domain on purpose.
 */
export const IS_INDEXABLE = SITE_URL === PRODUCTION_URL || process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
export const SITE_NAME = 'Vaivén';

/** Vaivén's multi-property booking engine (HotelSync), where the home search sends the visitor. */
export const BOOKING_ENGINE_URL =
  'https://book.vaivencol.com/multiproperty/es/M2IwOTk1MjE0M2I4MGY4YWM1NGM0MGZiMjY4NWM3ZDMyYWUzYzNjMg';

/** Booking engine for a single property (Kunas/HotelSync), the one independent properties use. */
export const PROPERTY_ENGINE_URL = 'https://book.vaivencol.com/engine/es';

/**
 * A property's own booking engine, e.g.
 * https://book.vaivencol.com/engine/es?engine_code=e47aa3f1…&roomtype=32951&adults=2&children=0&currency=COP
 * `engineCode` is the property's engine code, which is the catalog's building id.
 * `roomType` (a unit's id) opens that unit directly; without it the engine shows all the property's units.
 */
export function bookingEnginePropertyUrl(
  engineCode: string,
  options: { roomType?: string; adults?: string; children?: string } = {},
): string {
  const params = new URLSearchParams({ engine_code: engineCode });

  if (options.roomType) {
    params.set('roomtype', options.roomType);
  }
  params.set('adults', options.adults || '1');
  params.set('children', options.children || '0');
  params.set('currency', 'COP');

  return `${PROPERTY_ENGINE_URL}?${params.toString()}`;
}

/** Contact calls to action (the "¿Eres propietario?" blocks and the footer's Contacto link). Hidden for now; set to true to bring them back. */
export const SHOW_CONTACT_CTA = false;
export const SITE_TAGLINE = 'Cortas estadías en Colombia';
export const DEFAULT_DESCRIPTION =
  'Apartamentos y casas para estadías cortas en Santa Marta y otros destinos de Colombia.';

/** 1200x630 share image used when a page has no picture of its own. */
export const DEFAULT_OG_IMAGE = {
  url: '/og-vaiven.jpg',
  width: 1200,
  height: 630,
  alt: 'Vaivén, cortas estadías en Colombia',
};

/** Plain-text excerpt for meta descriptions: collapses whitespace and cuts at a word near `max`. */
export function excerpt(text: string, max = 155): string {
  const flat = text.replace(/\s+/g, ' ').trim();

  if (flat.length <= max) {
    return flat;
  }

  const cut = flat.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

// schema.org descriptions (JSON-LD) that tell search engines and AI assistants
// who Vaivén is and what each page holds. The layout puts the organization and
// the website on every page; each page adds its own block on top.
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';

/** Stable ids, so a page's blocks can point at the organization instead of repeating it. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const CONTACT = {
  phone: '+57 311 506 6327',
  email: 'contacto@vaivencol.com',
  street: 'Carrera 2 # 20 – 134, Playa Salguero',
  city: 'Santa Marta',
  region: 'Magdalena',
  country: 'CO',
};

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/profile.php?id=61556943585357',
  'https://www.instagram.com/vaivenestadias',
];

type JsonLd = Record<string, unknown>;

const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

/** The business behind the site, and the site itself: shared by every page. */
export function siteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LodgingBusiness'],
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: [`${SITE_NAME} – ${SITE_TAGLINE}`, 'Vaiven', 'Vaivén Cortas Estadías'],
        legalName: 'AR Soluciones Inmobiliarias S.A.S.',
        url: SITE_URL,
        logo: absolute('/logo-positivo-vaiven.png'),
        image: absolute('/og-vaiven.jpg'),
        description:
          'Vaivén es la marca de cortas estadías de AR Soluciones Inmobiliarias S.A.S.: apartamentos y lofts amoblados para arriendo por noches en Santa Marta, Colombia, con reserva directa en línea y atención personalizada antes, durante y después de la estadía.',
        slogan: SITE_TAGLINE,
        telephone: CONTACT.phone,
        email: CONTACT.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CONTACT.street,
          addressLocality: CONTACT.city,
          addressRegion: CONTACT.region,
          addressCountry: CONTACT.country,
        },
        areaServed: { '@type': 'City', name: 'Santa Marta' },
        priceRange: '$$',
        currenciesAccepted: 'COP',
        knowsLanguage: 'es',
        sameAs: SOCIAL_PROFILES,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: CONTACT.phone,
          email: CONTACT.email,
          availableLanguage: 'es',
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: DEFAULT_DESCRIPTION,
        inLanguage: 'es-CO',
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

interface PageJsonLdOptions {
  /** schema.org page type: WebPage, CollectionPage, AboutPage… */
  type: string;
  path: string;
  name: string;
  description: string;
  /** Extra fields for the page, e.g. mainEntity. */
  extra?: JsonLd;
}

/** One page of the site, tied to the website and the organization. */
export function pageJsonLd({ type, path, name, description, extra }: PageJsonLdOptions): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    inLanguage: 'es-CO',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORGANIZATION_ID },
    ...extra,
  };
}

/** A numbered list of links (properties, buildings), for listing pages. */
export function itemListJsonLd(items: { name: string; path: string; type?: string; image?: string }[]): JsonLd {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': item.type ?? 'Thing',
        name: item.name,
        url: absolute(item.path),
        ...(item.image ? { image: absolute(item.image) } : {}),
      },
    })),
  };
}

/** Questions and answers shown on a page, as an FAQPage. */
export function faqJsonLd(questions: { question: string; answer: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

import type { Metadata } from 'next';
import Menu from '@/components/menu/Menu';
import { pageMetadata } from '@/lib/seo';
import HomeHero, { HERO_POSTER } from '@/components/listings/HomeHero';
import DiscoverPlaces from '@/components/listings/DiscoverPlaces';
import FloatingWhatsapp from '@/components/contact/FloatingWhatsapp';
import HomeFaq, { HOME_FAQ } from '@/components/faq/HomeFaq';
import JsonLd from '@/components/seo/JsonLd';
import { faqJsonLd, pageJsonLd } from '@/lib/structuredData';
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({ path: '/' });

export default function Home() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: 'WebPage',
          path: '/',
          name: `${SITE_NAME} – ${SITE_TAGLINE}`,
          description: DEFAULT_DESCRIPTION,
        })}
      />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />
      {/* React hoists this into <head>, so the poster (the page's largest paint) starts downloading with the
          HTML instead of after the video tag. */}
      <link
        rel='preload'
        as='image'
        href={HERO_POSTER}
        fetchPriority='high'
      />
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>
      <main>
        <HomeHero />
        <DiscoverPlaces />
        {/* Solid and above the hero, which stays sticky behind the page on sm+. */}
        <div className='relative z-10 bg-background'>
          <HomeFaq />
        </div>
      </main>
      <FloatingWhatsapp page='Inicio' />
    </>
  );
}

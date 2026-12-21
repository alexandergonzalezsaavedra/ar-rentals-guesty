import type { Metadata } from 'next';
import Link from 'next/link';
import { IconMap2, IconMapPin } from '@tabler/icons-react';
import Menu from '@/components/menu/Menu';
import PageBreadcrumbs from '@/components/breadcrumbs/PageBreadcrumbs';
import LugaresTuristicosTabs from '@/components/listings/LugaresTuristicosTabs';
import { spaceGrotesk } from '@/lib/fonts';
import { pageMetadata } from '@/lib/seo';
import ScrollLine from '@/components/effects/ScrollLine';
import FloatingWhatsapp from '@/components/contact/FloatingWhatsapp';
import JsonLd from '@/components/seo/JsonLd';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata: Metadata = pageMetadata({
  title: 'Lugares turísticos en Santa Marta',
  description:
    'Playas, parques naturales, sitios históricos y culturales, lugares de interés y vida nocturna cerca de su alojamiento en Santa Marta.',
  path: '/lugares-turisticos',
});

// The places shown in the tabs, for the page's structured data. The tabs'
// own list lives in a client component, which a server page can't read
// values from: keep both in step when a place is added or removed.
const PLACES = [
  'Playa Blanca',
  'Playa Cristal',
  'Playa Cinto',
  'Bahía Concha',
  'El Rodadero',
  'Taganga',
  'Parque Nacional Natural Tayrona',
  'Sierra Nevada de Santa Marta',
  'Minca',
  'Ciudad Perdida - Teyuna',
  'Quinta de San Pedro Alejandrino',
  'Centro Histórico de Santa Marta',
  'Museo del Oro Tairona',
  'Pueblo Indígena Chairama',
  'Malecón de Santa Marta',
  'Cerro Ziruma',
  'Cascadas de Marinka, Minca',
  'Acuario y Museo del Mar del Rodadero',
  'La Puerta',
  'Donde Chucho',
  'La Brisa Loca Rooftop',
  'El Mirador, Taganga',
];

export default function LugaresTuristicosPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: 'CollectionPage',
          path: '/lugares-turisticos',
          name: 'Lugares turísticos en Santa Marta',
          description:
            'Playas, parques naturales, sitios históricos y culturales, sitios de interés y vida nocturna cerca de los alojamientos de Vaivén en Santa Marta.',
          extra: {
            about: { '@type': 'City', name: 'Santa Marta', address: { '@type': 'PostalAddress', addressCountry: 'CO' } },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: PLACES.length,
              itemListElement: PLACES.map((name, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: { '@type': 'TouristAttraction', name },
              })),
            },
          },
        })}
      />
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>

      <main>
        <PageBreadcrumbs
          items={[
            { label: 'Lugares Turísticos', icon: <IconMap2 size={12} /> },
          ]}
        />

        {/* `isolate` gives the scroll line a layer of its own to sit behind the content. */}
        <div className='relative isolate w-full px-4 py-10'>
          <ScrollLine />
          <div className='text-center'>
            <Link
              href='/alojamiento?destino=Santa+Marta'
              className='inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors duration-300 ease-brand hover:bg-primary hover:text-white'
            >
              <IconMapPin size={14} />
              Santa Marta
            </Link>

            <h1
              className={`${spaceGrotesk.className} mt-3 text-3xl font-bold text-foreground sm:text-6xl`}
            >
              Lugares Turísticos
            </h1>
            <p className='mx-auto mt-2 max-w-2xl text-default-500'>
              Los mejores lugares turísticos de Santa Marta son sus playas (Playa
              Blanca, Bahía Concha, Taganga), el Parque Tayrona, la Sierra Nevada,
              Minca y Ciudad Perdida. Aquí los encuentras por categoría, cerca de
              tu próximo alojamiento.
            </p>
          </div>

          <div className='mt-8'>
            <LugaresTuristicosTabs />
          </div>
        </div>
      </main>
      <FloatingWhatsapp page='Lugares turísticos' />
    </>
  );
}

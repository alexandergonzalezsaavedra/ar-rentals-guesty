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

export const metadata: Metadata = pageMetadata({
  title: 'Lugares turísticos en Santa Marta',
  description:
    'Playas, parques naturales, sitios históricos y culturales, lugares de interés y vida nocturna cerca de su alojamiento en Santa Marta.',
  path: '/lugares-turisticos',
});

export default function LugaresTuristicosPage() {
  return (
    <>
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
              Naturaleza, cultura, historia y vida nocturna: todo lo que puedes
              vivir alrededor de tu próximo alojamiento en Santa Marta.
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

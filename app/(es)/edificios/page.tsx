import type { Metadata } from 'next';
import { IconBuilding } from '@tabler/icons-react';
import Menu from '@/components/menu/Menu';
import PageBreadcrumbs from '@/components/breadcrumbs/PageBreadcrumbs';
import BuildingCard from '@/components/listings/BuildingCard';
import { listBuildings } from '@/lib/catalog';
import { spaceGrotesk } from '@/lib/fonts';
import { pageMetadata } from '@/lib/seo';
import FloatingWhatsapp from '@/components/contact/FloatingWhatsapp';

export const metadata: Metadata = pageMetadata({
  title: 'Edificios',
  description: 'Conozca los edificios donde Vaivén tiene alojamientos para estadías cortas y elija el suyo.',
  path: '/edificios',
});

export default function EdificiosPage() {
  return (
    <>
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>
      <PageBreadcrumbs items={[{ label: 'Edificios', icon: <IconBuilding size={12} /> }]} />
      <main className='container mx-auto px-4 py-8 sm:py-12'>
        <h1 className={`${spaceGrotesk.className} text-center text-3xl font-bold text-foreground sm:text-6xl`}>
          Nuestros edificios
        </h1>
        <p className='mx-auto mt-3 mb-8 max-w-xl text-center text-default-500 sm:mb-12'>
          Elija un edificio para ver todos sus alojamientos.
        </p>
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {listBuildings().map((building, index) => (
            <BuildingCard
              key={building.id}
              building={building}
              index={index}
            />
          ))}
        </div>
      </main>
      <FloatingWhatsapp page='Edificios' />
    </>
  );
}

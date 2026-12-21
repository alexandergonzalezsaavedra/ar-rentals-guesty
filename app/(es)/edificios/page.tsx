import type { Metadata } from 'next';
import { IconBuilding } from '@tabler/icons-react';
import Menu from '@/components/menu/Menu';
import PageBreadcrumbs from '@/components/breadcrumbs/PageBreadcrumbs';
import BuildingCard from '@/components/listings/BuildingCard';
import { listBuildings } from '@/lib/catalog';
import { spaceGrotesk } from '@/lib/fonts';
import { pageMetadata } from '@/lib/seo';
import FloatingWhatsapp from '@/components/contact/FloatingWhatsapp';
import JsonLd from '@/components/seo/JsonLd';
import { itemListJsonLd, pageJsonLd } from '@/lib/structuredData';

export const metadata: Metadata = pageMetadata({
  title: 'Edificios',
  description: 'Conozca los edificios donde Vaivén tiene alojamientos para estadías cortas y elija el suyo.',
  path: '/edificios',
});

export default function EdificiosPage() {
  const buildings = listBuildings();
  const unitCount = buildings.reduce((total, building) => total + building.unitCount, 0);

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: 'CollectionPage',
          path: '/edificios',
          name: 'Edificios con alojamientos de Vaivén',
          description: `Los ${buildings.length} edificios de Santa Marta donde Vaivén tiene ${unitCount} alojamientos para estadías cortas.`,
          extra: {
            mainEntity: itemListJsonLd(
              buildings.map((building) => ({
                type: 'ApartmentComplex',
                name: building.name,
                path: building.path,
                image: building.image || undefined,
              })),
            ),
          },
        })}
      />
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>
      <PageBreadcrumbs items={[{ label: 'Edificios', icon: <IconBuilding size={12} /> }]} />
      <main className='container mx-auto px-4 py-8 sm:py-12'>
        <h1 className={`${spaceGrotesk.className} text-center text-3xl font-bold text-foreground sm:text-6xl`}>
          Nuestros edificios
        </h1>
        <p className='mx-auto mt-3 mb-8 max-w-2xl text-center text-balance text-default-500 sm:mb-12'>
          Vaivén tiene {unitCount} alojamientos para estadías cortas en {buildings.length} edificios de Santa Marta,
          Colombia. Elija un edificio para ver todos sus apartamentos y lofts.
        </p>
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {buildings.map((building, index) => (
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

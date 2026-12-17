import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { IconBuilding, IconCheck, IconMapPin } from '@tabler/icons-react';
import Menu from '@/components/menu/Menu';
import ScrollToTopOnArrive from '@/components/effects/ScrollToTopOnArrive';
import PageBreadcrumbs from '@/components/breadcrumbs/PageBreadcrumbs';
import PropertyCard from '@/components/listings/PropertyCard';
import { AMENITY_LABELS, getBuildingBySlug, listBuildings, listBuildingUnits } from '@/lib/catalog';
import { buildingPath } from '@/lib/properties';
import { spaceGrotesk } from '@/lib/fonts';
import { pageMetadata } from '@/lib/seo';
import { excerpt } from '@/lib/site';

export function generateStaticParams() {
  return listBuildings().map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: PageProps<'/edificios/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const building = getBuildingBySlug(slug);

  if (!building) {
    return { title: 'Edificio no encontrado', robots: { index: false } };
  }

  return pageMetadata({
    title: `${building.name} en ${building.city}`,
    description: excerpt(`Alojamientos en el edificio ${building.name}, ${building.city}. ${building.description}`),
    path: buildingPath(building),
    image: building.images[0] ? { url: building.images[0], alt: `Edificio ${building.name}` } : undefined,
  });
}

export default async function EdificioPage(props: PageProps<'/edificios/[slug]'>) {
  const { slug } = await props.params;
  const building = getBuildingBySlug(slug);

  if (!building) {
    notFound();
  }

  const units = listBuildingUnits(building.id);
  const cover = building.images[0];

  return (
    <>
      <ScrollToTopOnArrive />
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>
      <PageBreadcrumbs
        items={[
          { label: 'Edificios', href: '/edificios', icon: <IconBuilding size={12} /> },
          { label: building.name },
        ]}
      />
      <main className='container mx-auto px-4 py-8 sm:py-12'>
        <section className='grid items-center gap-6 lg:grid-cols-2 lg:gap-12'>
          {cover && (
            <div className='relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-content2'>
              <Image
                src={cover}
                alt={`Edificio ${building.name}`}
                fill
                loading='eager'
                fetchPriority='high'
                sizes='(max-width: 1024px) 100vw, 50vw'
                className='object-cover'
              />
            </div>
          )}
          <div>
            <h1 className={`${spaceGrotesk.className} text-3xl font-bold text-foreground sm:text-5xl`}>
              {building.name}
            </h1>
            <p className='mt-3 flex items-start gap-1.5 text-sm text-default-500'>
              <IconMapPin
                size={18}
                className='shrink-0'
              />
              {[building.address, building.city].filter(Boolean).join(', ')}
            </p>
            <p className='mt-5 whitespace-pre-line text-default-600'>{building.description}</p>
            {building.amenities.length > 0 && (
              <ul className='mt-6 flex flex-wrap gap-2'>
                {building.amenities.map((code) => (
                  <li
                    key={code}
                    className='flex items-center gap-1.5 rounded-full bg-content2 px-3 py-1.5 text-xs text-default-600'
                  >
                    <IconCheck
                      size={14}
                      className='text-primary'
                    />
                    {AMENITY_LABELS[code] ?? code}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className='mt-12 sm:mt-16'>
          <h2 className={`${spaceGrotesk.className} text-2xl font-bold text-foreground sm:text-4xl`}>
            Alojamientos en {building.name}
          </h2>
          <p className='mt-2 mb-6 text-sm text-default-500'>
            {units.length} {units.length === 1 ? 'alojamiento' : 'alojamientos'}
          </p>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {units.map((unit, index) => (
              <PropertyCard
                key={unit.id}
                listing={unit}
                index={index}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

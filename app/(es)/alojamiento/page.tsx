import type { Metadata } from 'next';
import { ConciergeBell } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import Menu from '@/components/menu/Menu';
import PropertyListings from '@/components/listings/PropertyListings';
import PageBreadcrumbs from '@/components/breadcrumbs/PageBreadcrumbs';
import FloatingWhatsapp from '@/components/contact/FloatingWhatsapp';
import JsonLd from '@/components/seo/JsonLd';
import { listProperties } from '@/lib/catalog';
import { isInDestination, propertyPath } from '@/lib/properties';
import { itemListJsonLd, pageJsonLd } from '@/lib/structuredData';

function destinationFrom(searchParams: Record<string, string | string[] | undefined>): string | undefined {
  const destination = searchParams.destino;
  return Array.isArray(destination) ? destination[0] : destination;
}

export async function generateMetadata(props: PageProps<'/alojamiento'>): Promise<Metadata> {
  const city = destinationFrom(await props.searchParams);
  const place = city ?? 'Colombia';

  return pageMetadata({
    title: `Alojamiento en ${place}`,
    description: `Apartamentos y casas para estadías cortas en ${place}. Filtre por destino, habitaciones y huéspedes con Vaivén.`,
    // Date and guest filters don't make a different page; the destination does.
    path: city ? `/alojamiento?destino=${encodeURIComponent(city)}` : '/alojamiento',
  });
}

export default async function AlojamientoPage(
  props: PageProps<'/alojamiento'>,
) {
  const searchParams = await props.searchParams;
  const city = destinationFrom(searchParams);
  const place = city ?? 'Colombia';
  const properties = (await listProperties()).filter((property) => !city || isInDestination(property, city));

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: 'CollectionPage',
          path: city ? `/alojamiento?destino=${encodeURIComponent(city)}` : '/alojamiento',
          name: `Alojamiento en ${place} para estadías cortas`,
          description: `Apartamentos y lofts amoblados para arriendo por noches en ${place}, con precio y disponibilidad en tiempo real.`,
          extra: {
            mainEntity: itemListJsonLd(
              properties.map((property) => ({
                type: 'VacationRental',
                name: property.title,
                path: propertyPath(property),
                image: property.picture.regular,
              })),
            ),
          },
        })}
      />
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>
      <PageBreadcrumbs
        items={[{ label: 'Alojamiento', icon: <ConciergeBell size={12} /> }]}
      />
      <main>
        {/* The banner below carries the visible headline; this names the page for search engines and screen readers. */}
        <h1 className='sr-only'>Alojamiento en {city ?? 'Colombia'} para estadías cortas</h1>
        <PropertyListings searchParams={searchParams} />
      </main>
      <FloatingWhatsapp page='Alojamiento' />
    </>
  );
}

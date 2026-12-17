import { getDestinationOptions, listProperties } from '@/lib/catalog';
import PropertyListingsGrid from './PropertyListingsGrid';
import type { PropertyFiltersValues } from './PropertyFilters';

interface PropertyListingsProps {
  searchParams?: { [key: string]: string | string[] | undefined };
}

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function PropertyListings({
  searchParams,
}: PropertyListingsProps) {
  const initialFilters: PropertyFiltersValues = {
    destination: firstValue(searchParams?.destino),
    minOccupancy: firstValue(searchParams?.minOccupancy),
    numberOfBedrooms: firstValue(searchParams?.numberOfBedrooms),
    numberOfBathrooms: firstValue(searchParams?.numberOfBathrooms),
    adults: firstValue(searchParams?.adults),
    children: firstValue(searchParams?.children),
  };

  const properties = await listProperties();

  if (properties.length === 0) {
    return (
      <p className='text-default-500 py-12 text-center'>
        No hay inmuebles disponibles.
      </p>
    );
  }

  return (
    <PropertyListingsGrid
      listings={properties}
      // The listing filters by city only; buildings are what it lists.
      destinationOptions={{ ...getDestinationOptions(), buildings: [] }}
      initialFilters={initialFilters}
    />
  );
}

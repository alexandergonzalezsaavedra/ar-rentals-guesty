import edificiosData from '@/lib/data/edificios.json';
import { slugify } from '@/lib/slugify';
import {
  buildCitySlug,
  buildTitleSlug,
  buildingPath,
  type Building,
  type BuildingSummary,
  type BuildingUnit,
  type DestinationOptions,
  type Property,
} from '@/lib/properties';

// The property catalog: the units (apartments) of Vaivén's buildings, kept locally in
// lib/data/edificios.json. Server-side only (the JSON is large): Client
// Components get what they need through props. To use a live source instead,
// change listProperties().

export const BUILDINGS: Building[] = edificiosData.buildings;

/** Spanish names for the booking engine's amenity codes. */
export const AMENITY_LABELS: Record<string, string> = {
  'air-conditioning': 'Aire acondicionado',
  balcony: 'Balcón',
  'city-view': 'Vista a la ciudad',
  elevator: 'Ascensor',
  fridge: 'Nevera',
  garage: 'Garaje',
  hob: 'Estufa',
  internet: 'Wifi',
  'ironing-facility': 'Plancha',
  jacuzzi: 'Jacuzzi',
  kitchen: 'Cocina',
  laundry: 'Lavandería',
  luxury: 'Lujo',
  microwave: 'Microondas',
  minibar: 'Minibar',
  'mountain-view': 'Vista a la montaña',
  oven: 'Horno',
  pool: 'Piscina',
  'private-bathroom': 'Baño privado',
  'private-parking': 'Parqueadero privado',
  'private-toilet': 'Sanitario privado',
  'public-parking': 'Parqueadero público',
  'river-view': 'Vista al río',
  sauna: 'Sauna',
  'sea-view': 'Vista al mar',
  shower: 'Ducha',
  'spa-wellness': 'Spa',
  teapot: 'Tetera',
  terrace: 'Terraza',
  'tv-cable': 'TV por cable',
  'tv-satellite': 'TV satelital',
};

/**
 * A unit (apartment) as a catalog entry. It takes its address from its
 * building, and its amenities are its own plus the building's (pool, elevator…).
 * With no photos of its own it falls back to the building's.
 */
function unitToProperty(unit: BuildingUnit, building: Building): Property {
  const photos = unit.images.length > 0 ? unit.images : building.images;
  const cover = photos[0] ?? '';
  const amenityCodes = [...new Set([...unit.amenities, ...building.amenities])];

  return {
    id: unit.id,
    title: unit.name,
    accommodates: unit.occupancy || unit.maxGuests,
    bedrooms: unit.bedrooms,
    bathrooms: unit.bathrooms,
    beds: 0,
    areaM2: unit.areaM2 || undefined,
    amenities: amenityCodes.map((code) => AMENITY_LABELS[code] ?? code),
    address: {
      full: [building.address, building.city, 'Magdalena, Colombia'].filter(Boolean).join(', '),
      city: building.city,
      state: building.city.includes('Magdalena') ? undefined : 'Magdalena',
      country: 'Colombia',
      lat: building.lat,
      lng: building.lng,
    },
    picture: { regular: cover, large: cover },
    pictures: photos.map((url) => ({ url, caption: unit.name })),
    description: { summary: unit.description || building.description },
    building: { id: building.id, name: building.name },
  };
}

/** Every unit of every building: what the site lists. */
export const PROPERTIES: Property[] = BUILDINGS.flatMap((building) =>
  building.units.map((unit) => unitToProperty(unit, building)),
);

/** Every property in the catalog. Async so a real data source can drop in without touching callers. */
export async function listProperties(): Promise<Property[]> {
  return PROPERTIES;
}

/** The property whose city/title slugs match the URL segments, or null. */
export async function getPropertyBySlug(citySlug: string, titleSlug: string): Promise<Property | null> {
  const properties = await listProperties();

  return (
    properties.find(
      (property) => buildCitySlug(property) === citySlug && buildTitleSlug(property) === titleSlug,
    ) ?? null
  );
}

/** The buildings that have units to rent, by name. */
export function listBuildings(): BuildingSummary[] {
  return BUILDINGS.filter((building) => building.units.length > 0)
    .map((building) => ({
      id: building.id,
      name: building.name,
      slug: slugify(building.name),
      path: buildingPath(building),
      city: building.city,
      image: building.images[0] ?? '',
      unitCount: building.units.length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

/** The building (with units to rent) whose name matches the URL segment, or null. */
export function getBuildingBySlug(slug: string): Building | null {
  return BUILDINGS.find((building) => building.units.length > 0 && slugify(building.name) === slug) ?? null;
}

/** The units of a building, as catalog entries. */
export function listBuildingUnits(buildingId: string): Property[] {
  return PROPERTIES.filter((property) => property.building?.id === buildingId);
}

/** Options for the "Destino" filter: every city, and every building with its cover photo. */
export function getDestinationOptions(): DestinationOptions {
  return {
    cities: [...edificiosData.destinations],
    buildings: BUILDINGS.map((building) => ({
      name: building.name,
      city: building.city,
      image: building.images[0] ?? '',
    })).sort((a, b) => a.name.localeCompare(b.name, 'es')),
  };
}

import { slugify } from '@/lib/slugify';

// Types and pure helpers for the property catalog, safe to import from Client
// Components. The data itself is loaded server-side in lib/catalog.ts.

export interface PropertyAddress {
  full: string;
  city: string;
  state?: string;
  country: string;
  lat: number;
  lng: number;
}

export interface PropertyDescription {
  summary?: string;
  space?: string;
  access?: string;
  interactionWithGuests?: string;
  notes?: string;
}

export interface PropertyRoom {
  name: string;
  /** Bed type (KING_BED, QUEEN_BED, DOUBLE_BED, SINGLE_BED, SOFA_BED, ...) → how many. */
  beds: Record<string, number>;
}

export interface Property {
  id: string;
  title: string;
  accommodates: number;
  bedrooms: number;
  bathrooms: number;
  beds: number;
  amenities: string[];
  address: PropertyAddress;
  /** Main photo: `regular` for cards, `large` for the detail hero. */
  picture: { regular: string; large: string };
  pictures: { url: string; caption: string }[];
  description?: PropertyDescription;
  rooms?: PropertyRoom[];
  /** Floor area in m². */
  areaM2?: number;
  /** The building the unit belongs to; its id is the booking engine's engine_code. */
  building?: { id: string; name: string };
}

// ---- Buildings ---------------------------------------------------------------
// Extracted from Vaivén's multi-property booking page (see lib/data/edificios.json,
// "source"); their photos live in public/edificios/<building>/.

export interface BuildingUnit {
  id: string;
  name: string;
  shortName: string;
  /** Guests the unit is sold for (the engine's occupancy). */
  occupancy: number;
  /** Most adults plus most children the engine accepts; can exceed occupancy. */
  maxGuests: number;
  maxAdults: number;
  maxChildren: number;
  bedrooms: number;
  bathrooms: number;
  areaM2: number;
  description: string;
  amenities: string[];
  /** Remote photo URLs on app.hotelsync.com (not downloaded). */
  images: string[];
}

export interface Building {
  id: string;
  name: string;
  /** "Apartamentos" or "Hotel". */
  type: string;
  city: string;
  address: string;
  postalCode: string;
  lat: number;
  lng: number;
  description: string;
  /** Amenity codes, e.g. "pool", "sea-view"; see AMENITY_LABELS. */
  amenities: string[];
  /** Local photo paths, e.g. "/edificios/porto-horizonte/01.webp". */
  images: string[];
  units: BuildingUnit[];
}

/** What the /edificios listing shows of a building, without its units and texts. */
export interface BuildingSummary {
  id: string;
  name: string;
  slug: string;
  path: string;
  city: string;
  image: string;
  unitCount: number;
}

/** Address of a building's page, e.g. "/edificios/porto-horizonte". */
export function buildingPath(building: Pick<Building, 'name'>): string {
  return `/edificios/${slugify(building.name)}`;
}

/** URL slug for a property's city, e.g. "santa-marta". */
export function buildCitySlug(property: Pick<Property, 'address'>): string {
  return slugify(property.address.city);
}

/** URL slug for a property's name, e.g. "loft-moderno-pet-friendly-con-balcon". */
export function buildTitleSlug(property: Pick<Property, 'title'>): string {
  return slugify(property.title);
}

/** Address of a property's detail page, e.g. "/alojamiento/santa-marta/loft-moderno-pet-friendly-con-balcon". */
export function propertyPath(property: Pick<Property, 'title' | 'address'>): string {
  return `/alojamiento/${buildCitySlug(property)}/${buildTitleSlug(property)}`;
}

/** Lowercase, without accents, for loose text comparison ("Gaíra" = "gaira"). */
export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/** Whether a property is in the given destination: its city, building or own name, exactly (accents and case aside). */
export function isInDestination(property: Pick<Property, 'title' | 'address' | 'building'>, destination: string): boolean {
  const needle = normalizeText(destination.trim());
  return [property.address.city, property.building?.name ?? '', property.title].some(
    (text) => normalizeText(text) === needle,
  );
}

export interface PropertyFilterValues {
  destination?: string;
  minOccupancy?: string;
  numberOfBedrooms?: string;
  numberOfBathrooms?: string;
}

/** Filters the catalog locally by destination, minimum guests, and minimum bedrooms and bathrooms. */
export function filterProperties(properties: Property[], filters: PropertyFilterValues): Property[] {
  const minGuests = Number(filters.minOccupancy ?? 0);
  const minBedrooms = Number(filters.numberOfBedrooms ?? 0);
  const minBathrooms = Number(filters.numberOfBathrooms ?? 0);

  return properties.filter(
    (property) =>
      (!filters.destination || isInDestination(property, filters.destination)) &&
      property.accommodates >= minGuests &&
      property.bedrooms >= minBedrooms &&
      property.bathrooms >= minBathrooms,
  );
}

/** What the "Destino" filter offers: cities, and buildings with a thumbnail. */
export interface DestinationOptions {
  cities: string[];
  buildings: { name: string; city: string; image: string }[];
}

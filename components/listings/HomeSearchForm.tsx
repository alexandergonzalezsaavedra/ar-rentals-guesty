'use client';

import { useState } from 'react';
import { BOOKING_ENGINE_URL } from '@/lib/site';
import type { DestinationOptions } from '@/lib/properties';
import PropertyFilters, { type PropertyFiltersValues } from './PropertyFilters';

/**
 * Address of Vaivén's booking engine for a home search, e.g.
 * …?currency=COP&dfrom=2026-12-17&dto=2026-12-18&adults=1&children=2&search=Gaira
 * Dates go only when both are set. The engine has no bedroom or bathroom
 * filter in its URL, so those steppers don't travel.
 */
export function bookingEngineSearchUrl(values: PropertyFiltersValues): string {
  const params = new URLSearchParams({ currency: 'COP' });

  if (values.checkIn && values.checkOut) {
    params.set('dfrom', values.checkIn);
    params.set('dto', values.checkOut);
  }
  params.set('adults', values.adults ?? '1');
  params.set('children', values.children ?? '0');
  params.set('search', values.destination ?? '');

  return `${BOOKING_ENGINE_URL}?${params.toString()}`;
}

const HomeSearchForm = ({ destinationOptions }: { destinationOptions: DestinationOptions }) => {
  const [resetKey, setResetKey] = useState(0);

  const handleSubmit = (values: PropertyFiltersValues) => {
    window.location.assign(bookingEngineSearchUrl(values));
  };

  const handleClear = () => setResetKey((key) => key + 1);

  return (
    <PropertyFilters
      key={resetKey}
      destinationOptions={destinationOptions}
      onSubmit={handleSubmit}
      onClear={handleClear}
      variant='glass'
    />
  );
};

export default HomeSearchForm;

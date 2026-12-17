'use client';

import { useState, type SubmitEvent } from 'react';
import { Button } from '@heroui/react';
import {
  getLocalTimeZone,
  parseDate,
  today,
  type DateValue,
} from '@internationalized/date';
import {
  IconBabyCarriage,
  IconBath,
  IconBed,
  IconFilter,
  IconUser,
  IconX,
} from '@tabler/icons-react';
import type { DestinationOptions } from '@/lib/properties';
import DestinationPicker from './DestinationPicker';
import StayDatesPicker from './StayDatesPicker';
import Stepper from './Stepper';

export interface PropertyFiltersValues {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  numberOfBedrooms?: string;
  numberOfBathrooms?: string;
  minOccupancy?: string;
  adults?: string;
  children?: string;
}

interface PropertyFiltersProps {
  destinationOptions: DestinationOptions;
  onSubmit: (values: PropertyFiltersValues) => void;
  onClear: () => void;
  isLoading?: boolean;
  initialValues?: PropertyFiltersValues;
  variant?: 'solid' | 'glass';
  /** Show the stay dates (the home search, which sends them to the booking engine). Default true. */
  withDates?: boolean;
  /** Show the minimum bedrooms and bathrooms (the listing page, which filters the local catalog; the booking engine has neither). Default false. */
  withRooms?: boolean;
}

const MAX_BEDROOMS = 5;
const MAX_BATHROOMS = 3;
const MAX_ADULTS = 8;
const MAX_CHILDREN = 5;

const PropertyFilters = ({
  destinationOptions,
  onSubmit,
  onClear,
  isLoading,
  initialValues,
  variant = 'solid',
  withDates = true,
  withRooms = false,
}: PropertyFiltersProps) => {
  const isGlass = variant === 'glass';
  const dividerColor = isGlass ? 'border-default-200/60' : 'border-default-200';
  // Without dates (the listing page) everything fits one row on wide screens. Four steppers
  // need a wider container than two, so the row starts later then; there they keep the label
  // above the buttons. Full class names, so Tailwind finds them.
  const row = withDates
    ? null
    : withRooms
      ? {
          wrap: '@6xl:flex @6xl:items-center @6xl:gap-3',
          destination: '@6xl:flex-1',
          steppers: '@6xl:mt-0 @6xl:flex-[2.8] @6xl:px-0',
          actions: '@6xl:mt-0 @6xl:shrink-0 @6xl:items-center',
          submit: '@6xl:h-14 @6xl:px-8',
        }
      : {
          wrap: '@4xl:flex @4xl:items-center @4xl:gap-3',
          destination: '@4xl:flex-1',
          steppers: '@4xl:mt-0 @4xl:flex-[1.2] @4xl:px-0',
          actions: '@4xl:mt-0 @4xl:shrink-0 @4xl:items-center',
          submit: '@4xl:h-14 @4xl:px-8',
        };
  const inlineSteppers = !withDates && !withRooms;
  const [dateError, setDateError] = useState<string | null>(null);
  const [destination, setDestination] = useState(initialValues?.destination);
  const [checkInDate, setCheckInDate] = useState<DateValue | null>(() =>
    initialValues?.checkIn ? parseDate(initialValues.checkIn) : null,
  );
  const [checkOutDate, setCheckOutDate] = useState<DateValue | null>(() =>
    initialValues?.checkOut ? parseDate(initialValues.checkOut) : null,
  );
  const [bedrooms, setBedrooms] = useState(() =>
    Number(initialValues?.numberOfBedrooms ?? 0),
  );
  const [bathrooms, setBathrooms] = useState(() =>
    Number(initialValues?.numberOfBathrooms ?? 0),
  );
  const [adultsCount, setAdultsCount] = useState(() =>
    Math.max(1, Number(initialValues?.adults ?? 1)),
  );
  const [childrenCount, setChildrenCount] = useState(() =>
    Number(initialValues?.children ?? 0),
  );

  // Stays start tomorrow at the earliest.
  const minCheckIn = today(getLocalTimeZone()).add({ days: 1 });

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const values: PropertyFiltersValues = {
      destination,
      checkIn: checkInDate?.toString(),
      checkOut: checkOutDate?.toString(),
      numberOfBedrooms: withRooms && bedrooms > 0 ? String(bedrooms) : undefined,
      numberOfBathrooms: withRooms && bathrooms > 0 ? String(bathrooms) : undefined,
      adults: adultsCount > 0 ? String(adultsCount) : undefined,
      children: adultsCount > 0 ? String(childrenCount) : undefined,
      minOccupancy:
        adultsCount > 0 ? String(adultsCount + childrenCount) : undefined,
    };

    if (Boolean(values.checkIn) !== Boolean(values.checkOut)) {
      setDateError('Complete check-in y check-out, o deje ambos vacíos.');
      return;
    }

    if (checkInDate && checkOutDate && checkOutDate.compare(checkInDate) <= 0) {
      setDateError('El check-out debe ser posterior al check-in.');
      return;
    }

    setDateError(null);
    onSubmit(values);
  };

  return (
    <form
      id='booking-filters'
      onSubmit={handleSubmit}
      className={
        isGlass
          ? '@container bg-content1/9 backdrop-blur-xl border border-white/10 shadow-2xl p-4 sm:p-6 rounded-2xl scroll-mt-4'
          : '@container mb-6 bg-content1 p-4 sm:p-6 rounded-2xl shadow-2xl scroll-mt-4'
      }
    >
      <div className={row?.wrap ?? ''}>
        <div className={row ? `grid grid-cols-1 gap-3 ${row.destination}` : 'grid grid-cols-1 @sm:grid-cols-3 gap-3'}>
          {withDates && (
            <div className='@sm:col-span-2'>
              <StayDatesPicker
                checkIn={checkInDate}
                checkOut={checkOutDate}
                minValue={minCheckIn}
                onChange={(start, end) => {
                  setCheckInDate(start);
                  setCheckOutDate(end);
                  setDateError(null);
                }}
              />
            </div>
          )}

          <DestinationPicker
            options={destinationOptions}
            value={destination}
            onChange={setDestination}
            size={withDates ? 'sm' : 'md'}
          />
        </div>

        <div
          className={`mt-4 grid grid-cols-2 px-4 ${
            isGlass ? 'divide-default-200/60 bg-content1/50 rounded-lg' : 'divide-default-200 bg-default-50 rounded-xl'
          } ${withRooms ? '@lg:grid-cols-4' : 'divide-x'} ${row?.steppers ?? ''}`}
        >
          <Stepper
            label='Adultos'
            tooltip='13 años o más'
            icon={<IconUser size={16} />}
            value={adultsCount}
            min={1}
            max={MAX_ADULTS}
            onChange={setAdultsCount}
            inlineOnWide={inlineSteppers}
            className={withRooms ? `border-b border-r @lg:border-b-0 ${dividerColor}` : ''}
          />

          <Stepper
            label='Niños'
            tooltip='Edad 0 - 12'
            icon={<IconBabyCarriage size={16} />}
            value={childrenCount}
            min={0}
            max={MAX_CHILDREN}
            onChange={setChildrenCount}
            inlineOnWide={inlineSteppers}
            className={withRooms ? `border-b @lg:border-b-0 @lg:border-r ${dividerColor}` : ''}
          />

          {withRooms && (
            <>
              <Stepper
                label='Habitaciones'
                tooltip='Cantidad mínima de habitaciones'
                icon={<IconBed size={16} />}
                value={bedrooms}
                min={0}
                max={MAX_BEDROOMS}
                onChange={setBedrooms}
                className={`border-r ${dividerColor}`}
              />

              <Stepper
                label='Baños'
                tooltip='Cantidad mínima de baños'
                icon={<IconBath size={16} />}
                value={bathrooms}
                min={0}
                max={MAX_BATHROOMS}
                onChange={setBathrooms}
              />
            </>
          )}
        </div>

        <div className={`flex gap-2 mt-4 ${row?.actions ?? ''}`}>
          <Button
            type='submit'
            color='primary'
            isLoading={isLoading}
            startContent={!isLoading && <IconFilter size={16} />}
            className={`flex-1 text-white font-medium ${row?.submit ?? ''}`}
            radius='full'
          >
            Buscar alojamiento
          </Button>
          <Button
            type='button'
            variant='light'
            isIconOnly
            aria-label='Limpiar filtros'
            onPress={onClear}
            radius='full'
          >
            <IconX size={16} />
          </Button>
        </div>
      </div>

      {dateError && <p className='text-danger text-xs mt-2'>{dateError}</p>}
    </form>
  );
};

export default PropertyFilters;

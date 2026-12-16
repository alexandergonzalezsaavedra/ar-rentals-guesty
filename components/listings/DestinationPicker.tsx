'use client';

import { useMemo, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { Popover, PopoverContent, PopoverTrigger } from '@heroui/react';
import { IconCheck, IconMapPin, IconSearch } from '@tabler/icons-react';
import { normalizeText, type DestinationOptions } from '@/lib/properties';

interface DestinationPickerProps {
  options: DestinationOptions;
  value?: string;
  onChange: (value: string | undefined) => void;
  size?: 'sm' | 'md';
}

const GroupTitle = ({ children }: { children: ReactNode }) => (
  <li className='px-2 pt-3 pb-1 font-mono text-[10px] tracking-[0.16em] text-default-400 uppercase'>{children}</li>
);

// "Destino" field: opens a list of cities and buildings (with their photo)
// under a search box. Picking the selected one again clears it.
const DestinationPicker = ({ options, value, onChange, size = 'sm' }: DestinationPickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const { cities, buildings } = useMemo(() => {
    const needle = normalizeText(query.trim());
    const matches = (text: string) => !needle || normalizeText(text).includes(needle);

    return {
      cities: options.cities.filter(matches),
      buildings: options.buildings.filter((building) => matches(building.name) || matches(building.city)),
    };
  }, [options, query]);

  const selectedBuilding = options.buildings.find((building) => building.name === value);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) setQuery('');
  };

  const handleSelect = (destination: string) => {
    onChange(destination === value ? undefined : destination);
    handleOpenChange(false);
  };

  const optionClass = (isSelected: boolean) =>
    `flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-small transition-colors hover:bg-default-100 ${
      isSelected ? 'font-semibold text-primary' : 'text-foreground'
    }`;

  return (
    <Popover
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      placement='bottom-start'
      offset={8}
    >
      <PopoverTrigger>
        <button
          type='button'
          aria-label={value ? `Destino: ${value}` : 'Añadir destino'}
          className={`flex w-full items-center gap-3 rounded-medium bg-default-100 px-3 text-left transition-[background-color,box-shadow] hover:bg-default-200 focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none ${
            size === 'sm' ? 'h-12' : 'h-14'
          } ${isOpen ? 'bg-content1 ring-2 ring-secondary hover:bg-content1' : ''}`}
        >
          <span className='relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-content1 text-default-600 dark:bg-default-200'>
            {selectedBuilding?.image ? (
              <Image
                src={selectedBuilding.image}
                alt=''
                fill
                sizes='32px'
                className='object-cover'
              />
            ) : (
              <IconMapPin size={18} />
            )}
          </span>
          <span className='flex min-w-0 flex-col'>
            <span className='text-[10px] font-semibold tracking-wider text-default-500 uppercase'>Destino</span>
            <span className={`truncate text-small ${value ? 'text-foreground' : 'text-default-400'}`}>
              {value ?? 'Añadir destino'}
            </span>
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className='w-80 items-stretch p-3'>
        <label className='flex items-center gap-2 rounded-xl bg-default-100 px-3 py-2.5 text-default-500 focus-within:ring-2 focus-within:ring-focus'>
          <IconSearch size={18} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={options.buildings.length > 0 ? 'Buscar destino o edificio' : 'Buscar destino'}
            aria-label={options.buildings.length > 0 ? 'Buscar destino o edificio' : 'Buscar destino'}
            className='w-full bg-transparent text-small text-foreground outline-none placeholder:text-default-400'
          />
        </label>

        <ul className='mt-1 flex max-h-80 flex-col overflow-y-auto'>
          {cities.length > 0 && <GroupTitle>Destinos</GroupTitle>}
          {cities.map((city) => (
            <li key={`city-${city}`}>
              <button
                type='button'
                onClick={() => handleSelect(city)}
                className={optionClass(city === value)}
              >
                <span className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-default-100 text-default-600'>
                  <IconMapPin size={18} />
                </span>
                <span className='flex-1'>{city}</span>
                {city === value && <IconCheck size={16} />}
              </button>
            </li>
          ))}

          {buildings.length > 0 && <GroupTitle>Edificios</GroupTitle>}
          {buildings.map((building) => (
            <li key={`building-${building.name}`}>
              <button
                type='button'
                onClick={() => handleSelect(building.name)}
                className={optionClass(building.name === value)}
              >
                <span className='relative size-10 shrink-0 overflow-hidden rounded-lg bg-default-100'>
                  {building.image && (
                    <Image
                      src={building.image}
                      alt=''
                      fill
                      sizes='40px'
                      className='object-cover'
                    />
                  )}
                </span>
                <span className='flex min-w-0 flex-1 flex-col'>
                  <span className='truncate'>{building.name}</span>
                  <span className='truncate text-tiny font-normal text-default-400'>{building.city}</span>
                </span>
                {building.name === value && <IconCheck size={16} />}
              </button>
            </li>
          ))}

          {cities.length === 0 && buildings.length === 0 && (
            <li className='px-2 py-3 text-center text-small text-default-400'>Sin destinos que coincidan</li>
          )}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default DestinationPicker;

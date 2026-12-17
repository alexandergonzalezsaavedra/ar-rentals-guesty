'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@heroui/react';
import {
  IconBath,
  IconBed,
  IconChevronDown,
  IconUsers,
} from '@tabler/icons-react';
import { EASE_BRAND } from '@/lib/easing';
import { trackInitiateCheckout } from '@/lib/metaPixel';
import type { Property } from '@/lib/properties';
import DotArrowLabel from './DotArrowLabel';
import PropertyActions from './PropertyActions';

interface PropertyHeroProps {
  listing: Property;
  /** The property's page in the booking engine (Kunas). */
  bookingUrl: string;
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

const PropertyHero = ({ listing, bookingUrl }: PropertyHeroProps) => {
  return (
    <section
      id='property-hero'
      className='relative flex min-h-[70vh] w-full scroll-mt-20 items-center justify-center overflow-hidden rounded-xl sm:min-h-[85vh]'
    >
      <div className='animate-curtain-reveal absolute inset-0'>
        <Image
          src={listing.picture.large}
          alt={listing.title}
          fill
          priority
          sizes='100vw'
          className='animate-kenburns object-cover'
        />
        <div className='absolute inset-0 bg-linear-to-b from-black/70 via-black/40 to-black/65' />
      </div>

      <div className='relative z-10 flex flex-col items-center gap-4 px-6 text-center'>
        <motion.div
          className='flex flex-col items-center gap-2'
          initial={{ opacity: 0, y: -28, filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 2, delay: 0.05, ease: EASE_BRAND }}
        >

          <h1 className='max-w-3xl text-3xl leading-tight font-bold text-white uppercase drop-shadow-lg sm:text-5xl'>
            {listing.title}
          </h1>

          <span className='text-large font-semibold max-w-xl text-white shadow-md'>
            {listing.address.full}
          </span>
        </motion.div>

        <motion.div
          className='flex flex-col items-center gap-4'
          initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 2, delay: 0.15, ease: EASE_BRAND }}
        >
          <div className='flex flex-wrap items-center gap-x-4 gap-y-1 py-2 text-xs text-white'>
            <span
              className='flex items-center gap-1.5'
              title='Huéspedes'
            >
              <span className='flex items-center justify-center w-10 h-10 rounded-md p-2 bg-black/40'>
                <IconUsers
                  size={20}
                  strokeWidth={1.5}
                  className='text-white me-1'
                />
                {listing.accommodates}
              </span>
            </span>
            <span
              className='flex items-center gap-1.5'
              title='Habitaciones'
            >
              <span className='flex items-center justify-center w-10 h-10 rounded-md p-2 bg-black/40 text-white'>
                <IconBed
                  size={20}
                  strokeWidth={1.5}
                  className='text-white me-1'
                />
                {listing.bedrooms}
              </span>
            </span>
            <span
              className='flex items-center gap-1.5'
              title='Baños'
            >
              <span className='flex items-center justify-center w-10 h-10 rounded-md p-2 bg-black/40'>
                <IconBath
                  size={20}
                  strokeWidth={1.5}
                  className='text-white me-1'
                />
                {listing.bathrooms}
              </span>
            </span>
          </div>

          <div className='flex flex-wrap items-center justify-center gap-3'>
            <Button
              as='a'
              href={bookingUrl}
              onPress={() => trackInitiateCheckout(listing.title)}
              color='primary'
              radius='full'
              size='lg'
              className='group px-8 font-bold text-white'
            >
              <DotArrowLabel>Ver disponibilidad y reservar</DotArrowLabel>
            </Button>
            <Button
              variant='bordered'
              radius='full'
              size='lg'
              className='border-white/70 px-8 font-bold text-white backdrop-blur-sm hover:bg-white/10'
              onPress={() => scrollToId('property-overview')}
            >
              Conocer el alojamiento
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Desktop: share and favorite ride on the hero's right edge and scroll away with it. */}
      <div className='absolute top-1/2 right-8 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex'>
        <PropertyActions listing={listing} />
      </div>

      <button
        type='button'
        aria-label='Desplazarse hacia la siguiente sección'
        onClick={() => scrollToId('property-overview')}
        className='absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white cursor-pointer'
      >
        <IconChevronDown size={40} />
      </button>
    </section>
  );
};

export default PropertyHero;

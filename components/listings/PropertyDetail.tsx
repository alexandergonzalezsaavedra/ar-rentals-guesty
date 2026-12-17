'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { Spinner } from '@heroui/react';
import {
  IconBath,
  IconBed,
  IconBrandWhatsapp,
  IconCheck,
  IconHome2,
  IconInfoCircle,
  IconChecklist,
  IconKey,
  IconMessageCircle,
  IconNotes,
  IconPhoto,
  IconUsers,
  type Icon,
} from '@tabler/icons-react';
import type { Property, PropertyDescription } from '@/lib/properties';
import FloatingBookingBar from './FloatingBookingBar';
import GridGallery from './GridGallery';
import MobileBookingNav from './MobileBookingNav';
import PropertyDetailSidebar from './PropertyDetailSidebar';
import SectionsParallaxSlider, { type SectionSlide } from './SectionsParallaxSlider';
import PropertyActions from './PropertyActions';
import HighlightedHeading from '@/components/listings/HighlightedHeading';
import { EASE_BRAND } from '@/lib/easing';
import { trackPropertyView } from '@/lib/tracking';
import { trackContact } from '@/lib/metaPixel';
import { propertyWhatsappHref } from '@/lib/whatsapp';

const PropertyLocationMap = dynamic(() => import('./PropertyLocationMap'), {
  ssr: false,
  loading: () => (
    <div className='mt-6 flex h-80 w-full items-center justify-center rounded-xl bg-default-50 sm:h-96'>
      <Spinner label='Cargando mapa...' />
    </div>
  ),
});

interface PropertyDetailProps {
  listing: Property;
  /** The property's page in the booking engine (Kunas). */
  bookingUrl: string;
}

const BED_TYPE_LABELS: Record<string, string> = {
  KING_BED: 'cama king',
  QUEEN_BED: 'cama queen',
  DOUBLE_BED: 'cama doble',
  SINGLE_BED: 'cama individual',
  SOFA_BED: 'sofá cama',
  BUNK_BED: 'litera',
  AIR_MATTRESS: 'colchón inflable',
  FLOOR_MATTRESS: 'colchón en el piso',
  WATER_BED: 'cama de agua',
  TODDLER_BED: 'cama para niños',
  CRIB: 'cuna',
};

const ROOM_NAME_LABELS: Record<string, string> = {
  Bedroom: 'Habitación',
  'Living room': 'Sala',
};

function describeBeds(beds: Record<string, number>): string {
  return Object.entries(beds)
    .filter(([, count]) => count > 0)
    .map(
      ([type, count]) =>
        `${count} ${BED_TYPE_LABELS[type] ?? type.toLowerCase().replace(/_/g, ' ')}`,
    )
    .join(', ');
}

const DESCRIPTION_SECTIONS: {
  key: keyof PropertyDescription;
  title: string;
  icon: Icon;
}[] = [
  { key: 'summary', title: 'Sobre este alojamiento', icon: IconInfoCircle },
  { key: 'space', title: 'El espacio', icon: IconHome2 },
  { key: 'access', title: 'Acceso de huéspedes', icon: IconKey },
  {
    key: 'interactionWithGuests',
    title: 'Atención durante su estadía',
    icon: IconMessageCircle,
  },
];

const DESCRIPTION_SLIDE_GROUPS: (typeof DESCRIPTION_SECTIONS)[number]['key'][][] = [
  ['summary', 'access', 'interactionWithGuests'],
  ['space'],
];

const PropertyDetail = ({ listing, bookingUrl }: PropertyDetailProps) => {
  const galleryImages = listing.pictures.map((picture) => ({
    url: picture.url,
    name: picture.caption || listing.title,
  }));

  const sleepingRooms = (listing.rooms ?? []).filter((room) =>
    Object.values(room.beds).some((count) => count > 0),
  );

  const hasDescription = DESCRIPTION_SECTIONS.some(
    ({ key }) => listing.description?.[key],
  );
  const hasAmenities = listing.amenities.length > 0;
  const hasCoords =
    Number.isFinite(listing.address.lat) &&
    Number.isFinite(listing.address.lng);

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  const stats = [
    {
      icon: IconUsers,
      value: listing.accommodates,
      label: listing.accommodates === 1 ? 'huésped' : 'huéspedes',
    },
    {
      icon: IconBed,
      value: listing.bedrooms,
      label: listing.bedrooms === 1 ? 'habitación' : 'habitaciones',
      detail: listing.beds > 0 ? `${listing.beds} ${listing.beds === 1 ? 'cama' : 'camas'}` : undefined,
    },
    {
      icon: IconBath,
      value: listing.bathrooms,
      label: listing.bathrooms === 1 ? 'baño' : 'baños',
    },
  ];

  // Remembered as a "property viewed" (only with personalization consent; lib/tracking checks).
  useEffect(() => {
    trackPropertyView(listing);
  }, [listing]);

  // Desktop: the share/favorite buttons sit on the hero (see PropertyHero)
  // until the content sheet has covered half the screen; then a copy rises in
  // under the section menu.
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const overview = document.getElementById('property-overview');

    if (!overview) return;

    const update = () => setIsPastHero(overview.getBoundingClientRect().top < window.innerHeight / 2);

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // The stay-related texts share one slide; "El espacio" keeps its own.
  // Groups left empty because the property has none of their texts are dropped.
  const descriptionSlides = DESCRIPTION_SLIDE_GROUPS.map((keys) =>
    DESCRIPTION_SECTIONS.filter(({ key }) => keys.includes(key) && listing.description?.[key]),
  ).filter((group) => group.length > 0);

  const renderDescriptionGroup = (group: typeof DESCRIPTION_SECTIONS) => (
    <>
      {group.map(({ key, title, icon: SectionIcon }, position) => (
        <section
          key={key}
          className={position > 0 ? 'mt-8 border-t border-default-200 pt-8 dark:border-default-100/20' : undefined}
        >
          <h2 className='mb-5 flex items-center gap-3 text-2xl leading-tight font-bold sm:text-4xl'>
            <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
              <SectionIcon size={26} />
            </span>
            {title}
          </h2>
          <p className='whitespace-pre-line text-default-600 lg:text-lg lg:leading-relaxed'>{listing.description?.[key]}</p>
        </section>
      ))}
    </>
  );

  // Each entry is one slide of the section slider. `navId` ties a slide to an
  // entry of the page navigation; slides without one belong to the section
  // before them.
  const slides: SectionSlide[] = [
    {
      key: 'capacity',
      label: 'Capacidad',
      navId: descriptionSlides.length > 0 ? 'property-description' : undefined,
      content: (
        <>
          <div className='mb-8 flex justify-start'>
            <HighlightedHeading />
          </div>
          {/* Always three across: stacked and centered on phones so the row stays compact, icon-beside-text from sm up. */}
          <div className='grid grid-cols-3 gap-2 sm:gap-4'>
            {stats.map(({ icon: StatIcon, value, label, detail }, index) => (
              <div
                key={label}
                data-reveal
                className='group flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left'
              >
                <span className='flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:size-16'>
                  <StatIcon
                    className='animate-icon-float size-7 sm:size-9'
                    style={{ animationDelay: `${index * 0.4}s` }}
                  />
                </span>
                <div className='min-w-0'>
                  <p className='text-2xl leading-none font-bold text-foreground sm:text-3xl'>{value}</p>
                  <p className='mt-1.5 font-mono text-[10px] tracking-wider text-default-600 uppercase sm:text-[11px]'>{label}</p>
                  {detail && <p className='font-mono text-[10px] tracking-wider text-default-400 uppercase'>{detail}</p>}
                </div>
              </div>
            ))}
          </div>

          {sleepingRooms.length > 0 && (
            <section className='mt-10 border-t border-default-200 pt-10 dark:border-default-100/20'>
              <h2 className='mb-5 flex items-center gap-3 text-2xl leading-tight font-bold sm:text-4xl'>
                <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                  <IconBed size={26} />
                </span>
                Distribución de camas
              </h2>
              <ul className='grid grid-cols-1 gap-3 text-sm text-default-600 sm:grid-cols-2 lg:text-base'>
                {sleepingRooms.map((room) => (
                  <li
                    key={room.name}
                    className='flex items-start gap-2 rounded-lg bg-content2 p-3'
                  >
                    <IconBed
                      size={22}
                      className='mt-0.5 shrink-0 text-primary'
                    />
                    <div>
                      <p className='font-medium text-default-700'>{ROOM_NAME_LABELS[room.name] ?? room.name}</p>
                      <p>{describeBeds(room.beds)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {descriptionSlides[0] && (
            <div className='mt-10 border-t border-default-200 pt-10 dark:border-default-100/20'>
              {renderDescriptionGroup(descriptionSlides[0])}
            </div>
          )}
        </>
      ),
    },
    // The first description group ("Sobre este alojamiento"…) shares the capacity slide; any others keep their own.
    ...descriptionSlides.slice(1).map(
      (group): SectionSlide => ({
        key: group.map(({ key }) => key).join('-'),
        label: group.length > 1 ? 'Descripción' : group[0].title,
        content: renderDescriptionGroup(group),
      }),
    ),
    {
      key: 'gallery',
      label: 'Galería',
      navId: 'property-gallery',
      content: (
        <section>
          <h2 className='mb-3 flex items-center gap-3 text-2xl leading-tight font-bold sm:text-4xl'>
            <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
              <IconPhoto size={26} />
            </span>
            Conoce cada espacio
          </h2>
          <p className='text-sm text-default-500 lg:text-base'>
            Recorre la propiedad en imágenes y descubre los detalles que harán de tu estadía una experiencia
            inolvidable.
          </p>
          {/* Room above and below, so the first and last rows of photos aren't pressed against the text or the card's edge. */}
          <div className='mt-8 mb-12 overflow-hidden rounded-xl lg:mt-10 lg:mb-16'>
            <GridGallery
              images={galleryImages}
              quantityImageRow={4}
            />
          </div>
        </section>
      ),
    },
    ...(hasAmenities
      ? [
          {
            key: 'amenities',
            label: 'Comodidades',
            navId: 'property-amenities',
            content: (
              <section>
                <h2 className='mb-5 flex items-center gap-3 text-2xl leading-tight font-bold sm:text-4xl'>
                  <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                    <IconChecklist size={26} />
                  </span>
                  Comodidades
                </h2>
                <ul className='grid grid-cols-2 gap-2 text-sm text-default-600 sm:grid-cols-3 lg:text-base'>
                  {listing.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className='flex items-center gap-2.5 rounded-lg bg-content2 px-3 py-2.5 transition-colors duration-200 hover:bg-primary/10'
                    >
                      <span className='flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary'>
                        <IconCheck size={16} />
                      </span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </section>
            ),
          },
        ]
      : []),
    ...(hasCoords
      ? [
          {
            key: 'location',
            label: 'Ubicación',
            navId: 'property-location',
            content: (
              <PropertyLocationMap
                lat={listing.address.lat}
                lng={listing.address.lng}
                address={listing.address.full}
              />
            ),
          },
        ]
      : []),
    ...(listing.description?.notes
      ? [
          {
            key: 'notes',
            label: 'Notas',
            navId: 'property-notes',
            content: (
              <section className='flex items-start gap-3 text-foreground'>
                <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary'>
                  <IconNotes size={26} />
                </span>
                <div>
                  <h2 className='mb-1 text-2xl leading-tight font-bold sm:text-4xl'>Notas importantes</h2>
                  <p className='whitespace-pre-line text-default-700 lg:text-lg lg:leading-relaxed'>{listing.description.notes}</p>
                </div>
              </section>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className='pb-6 lg:pb-0'>
      {/* Below lg the mobile nav owns the bottom edge, so these sit just above it in the corner. */}
      <div className='fixed right-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-3 sm:right-6 lg:hidden'>
        <PropertyActions listing={listing} />
      </div>

      <div
        id='property-overview'
        className='mt-6 scroll-mt-20 lg:flex lg:items-start lg:gap-6'
      >
        {/* Desktop: the section menu, and once the hero has scrolled away, the share, favorite and WhatsApp buttons rising in beneath it. */}
        <div className='z-30 hidden shrink-0 flex-col items-start gap-3 self-start lg:sticky lg:top-24 lg:flex'>
          <PropertyDetailSidebar
            hasDescription={hasDescription}
            hasAmenities={hasAmenities}
            hasLocation={hasCoords}
            hasNotes={Boolean(listing.description?.notes)}
            expanded={isSidebarExpanded}
            onToggle={() => setIsSidebarExpanded((value) => !value)}
          />

          <AnimatePresence>
            {isPastHero && (
              <motion.div
                key='actions'
                initial={{ opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.6, ease: EASE_BRAND }}
                className='flex w-16 flex-col items-center gap-3'
              >
                <PropertyActions listing={listing} />
                <a
                  href={propertyWhatsappHref(listing.title)}
                  onClick={() => trackContact(listing.title)}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Escribir por WhatsApp'
                  title='Escribir por WhatsApp'
                  className='flex size-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 active:scale-90'
                >
                  <IconBrandWhatsapp size={24} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* min-w-0 keeps the column at its width whatever the slides hold. */}
        <div className='min-w-0 lg:flex-1'>
          <SectionsParallaxSlider slides={slides} />
        </div>
      </div>

      <FloatingBookingBar
        title={listing.title}
        bookingUrl={bookingUrl}
        isVisible={isPastHero}
      />

      <MobileBookingNav
        title={listing.title}
        bookingUrl={bookingUrl}
        hasDescription={hasDescription}
        hasAmenities={hasAmenities}
        hasLocation={hasCoords}
      />
    </div>
  );
};

export default PropertyDetail;

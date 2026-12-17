'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { IconCalendarCheck } from '@tabler/icons-react';
import { EASE_BRAND } from '@/lib/easing';
import { spaceGrotesk } from '@/lib/fonts';
import { trackInitiateCheckout } from '@/lib/metaPixel';

interface FloatingBookingBarProps {
  title: string;
  /** The unit's page in the booking engine (Kunas). */
  bookingUrl: string;
  isVisible: boolean;
}

// Desktop only (mobile has the bottom nav): once the hero has scrolled away,
// the way to book stays on screen in the bottom-right corner, with the unit's
// name, for the rest of the page.
const FloatingBookingBar = ({ title, bookingUrl, isVisible }: FloatingBookingBarProps) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        key='floating-booking-bar'
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32 }}
        transition={{ duration: 0.6, ease: EASE_BRAND }}
        className='fixed right-6 bottom-6 z-40 hidden items-center gap-5 rounded-2xl border border-default-200 bg-content1/95 py-3 pr-3 pl-5 shadow-2xl backdrop-blur-md lg:flex dark:border-default-100/20'
      >
        <div className='min-w-0 max-w-64'>
          <p className={`${spaceGrotesk.className} truncate text-sm font-bold text-foreground`}>{title}</p>
          <p className='text-sm text-default-500'>Elija sus fechas y reserve en línea</p>
        </div>
        <a
          href={bookingUrl}
          onClick={() => trackInitiateCheckout(title)}
          className='flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 font-bold text-white shadow-md transition-transform hover:scale-[1.03] active:scale-95'
        >
          <IconCalendarCheck size={20} />
          Ver disponibilidad y reservar
        </a>
      </motion.div>
    )}
  </AnimatePresence>
);

export default FloatingBookingBar;

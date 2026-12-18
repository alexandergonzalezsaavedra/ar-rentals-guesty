'use client';

import { motion } from 'framer-motion';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import { EASE_BRAND } from '@/lib/easing';
import { trackContact } from '@/lib/metaPixel';
import { generalWhatsappHref } from '@/lib/whatsapp';

interface FloatingWhatsappProps {
  /** Name of the page it's on, sent to the Meta Pixel with the click (e.g. "Inicio"). */
  page: string;
}

// WhatsApp button fixed to the bottom-right corner of the general pages. A
// property page has its own WhatsApp button, which asks about that property.
const FloatingWhatsapp = ({ page }: FloatingWhatsappProps) => (
  <motion.a
    href={generalWhatsappHref()}
    target='_blank'
    rel='noopener noreferrer'
    aria-label='Escribir por WhatsApp'
    title='Escribir por WhatsApp'
    onClick={() => trackContact(`Botón flotante: ${page}`)}
    initial={{ opacity: 0, scale: 0.6, y: 24 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 1, ease: EASE_BRAND }}
    className='fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/70 transition-transform hover:scale-110 active:scale-95 sm:right-6 sm:bottom-6 dark:ring-black/40'
  >
    <IconBrandWhatsapp size={30} />
  </motion.a>
);

export default FloatingWhatsapp;

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Card, CardBody } from '@heroui/react';
import { IconBuilding, IconMapPin } from '@tabler/icons-react';
import { spaceGrotesk } from '@/lib/fonts';
import type { BuildingSummary } from '@/lib/properties';

interface BuildingCardProps {
  building: BuildingSummary;
  index?: number;
}

// A building in the /edificios listing. It has no favorite button on purpose:
// only units (PropertyCard) can be saved as favorites.
const BuildingCard = ({ building, index = 0 }: BuildingCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(12px)', y: 24 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.08, 0.4),
        ease: 'easeOut',
      }}
    >
      <Card
        shadow='sm'
        className='group p-0'
      >
        <div className='relative aspect-4/3 w-full overflow-hidden bg-content2'>
          {building.image && (
            <Image
              src={building.image}
              alt={`Edificio ${building.name}`}
              fill
              loading={index < 3 ? 'eager' : 'lazy'}
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
              className='object-cover transition-transform duration-300 ease-out group-hover:scale-110'
            />
          )}
          <span className='absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm'>
            {building.unitCount} {building.unitCount === 1 ? 'alojamiento' : 'alojamientos'}
          </span>
        </div>

        <CardBody className='gap-1 p-4 text-center'>
          <h2 className={`${spaceGrotesk.className} line-clamp-1 text-xl font-bold text-foreground`}>
            {building.name}
          </h2>
          <p className='mb-2 flex items-center justify-center gap-1 text-xs text-default-500'>
            <IconMapPin size={14} />
            <span className='line-clamp-1'>{building.city}</span>
          </p>
          <Button
            as={Link}
            href={building.path}
            aria-label={`Ver edificio ${building.name}`}
            color='primary'
            size='md'
            radius='full'
            className='w-full font-bold text-white'
          >
            Ver edificio <IconBuilding size={18} />
          </Button>
        </CardBody>
      </Card>
    </motion.div>
  );
};

export default BuildingCard;

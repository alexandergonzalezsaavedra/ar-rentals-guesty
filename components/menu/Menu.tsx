'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Button,
} from '@heroui/react';
import Image from 'next/image';
import ButtonChangeTheme from '../theme/ButtonChangeTheme';
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBuilding,
  IconHeart,
  IconMap2,
} from '@tabler/icons-react';
import { ConciergeBell } from 'lucide-react';
import { useFavorites } from '@/hooks/favorites/useFavorites';

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const Menu = () => {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const isAlojamientoActive = isActivePath(pathname, '/alojamiento');
  const isEdificiosActive = isActivePath(pathname, '/edificios');
  const isDestinosActive = isActivePath(pathname, '/lugares-turisticos');

  const { favorites } = useFavorites();
  const favoritesCount = Object.keys(favorites).length;

  const mobileMenuItems = [
    {
      label: 'Alojamiento',
      href: '/alojamiento',
      icon: ConciergeBell,
      isActive: isAlojamientoActive,
    },
    {
      label: 'Edificios',
      href: '/edificios',
      icon: IconBuilding,
      isActive: isEdificiosActive,
    },
    {
      label: 'Destinos',
      href: '/lugares-turisticos',
      icon: IconMap2,
      isActive: isDestinosActive,
    },
  ];

  const navbar = (
    <Navbar
      maxWidth='2xl'
      position='sticky'
      isBlurred={false}
      classNames={{ base: 'z-50', wrapper: 'px-3 sm:px-6', menu: 'z-50 bg-background' }}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className='sm:hidden'
        />
        <NavbarBrand>
          <Link href='/'>
            {/* Dark lettering on the light theme, light lettering on the dark one.
                width/height are the largest size it's shown at (140x48, same
                aspect ratio as the file), so Next serves a small file; CSS sets
                the displayed size. On phones the brand slot is
                narrow, so the logo gets a smaller height instead of being
                squeezed sideways by max-width, and object-contain guards the
                proportions if it ever is. */}
            <Image
              src='/logo-positivo-vaiven.png'
              alt='Vaivén - Cortas estadías'
              width={140}
              height={48}
              loading='eager'
              className='h-9 w-auto object-contain sm:h-12 dark:hidden'
            />
            <Image
              src='/logo-negativo-vaiven.png'
              alt='Vaivén - Cortas estadías'
              width={140}
              height={48}
              className='hidden h-9 w-auto object-contain sm:h-12 dark:block'
            />
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent
        className='hidden sm:flex'
        justify='center'
      >
        <NavbarItem>
          <div className='flex items-center gap-1 rounded-full border border-default-200/60 bg-content2/60 px-2 py-1 backdrop-blur-md'>
            <Button
              as='a'
              href='/alojamiento'
              radius='full'
              size='sm'
              variant={isAlojamientoActive ? 'solid' : 'light'}
              className={
                isAlojamientoActive
                  ? 'group bg-content1 text-foreground font-semibold shadow-sm'
                  : 'group bg-transparent text-default-500 font-medium'
              }
            >
              <span className='flex flex-row items-center gap-1'>
                <ConciergeBell
                  className={`${isAlojamientoActive ? 'text-primary' : 'text-default'} hidden transition-transform duration-300 ease-out group-hover:-rotate-12 group-hover:scale-110 md:block`}
                  size={18}
                />
                Alojamiento
              </span>
            </Button>
            <Button
              as='a'
              href='/edificios'
              radius='full'
              size='sm'
              variant={isEdificiosActive ? 'solid' : 'light'}
              className={
                isEdificiosActive
                  ? 'group bg-content1 text-foreground font-semibold shadow-sm'
                  : 'group bg-transparent text-default-500 font-medium'
              }
            >
              <span className='flex flex-row items-center gap-1'>
                <IconBuilding
                  className={`${isEdificiosActive ? 'text-primary' : 'text-default'} hidden transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 md:block`}
                  size={18}
                />
                Edificios
              </span>
            </Button>
            <Button
              as='a'
              href='/lugares-turisticos'
              radius='full'
              size='sm'
              variant={isDestinosActive ? 'solid' : 'light'}
              className={
                isDestinosActive
                  ? 'group bg-content1 text-foreground font-semibold shadow-sm'
                  : 'group bg-transparent text-default-500 font-medium'
              }
            >
              <span className='flex flex-row items-center gap-1'>
                <IconMap2
                  className={`${isDestinosActive ? 'text-primary' : 'text-default'} hidden transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 md:block`}
                  size={18}
                />
                Destinos
              </span>
            </Button>
          </div>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent
        justify='end'
        className='gap-0 sm:gap-1'
      >
        {favoritesCount > 0 && (
          <NavbarItem>
            <Button
              as={Link}
              href='/favoritos'
              aria-label='Ver favoritos'
              color='default'
              variant='light'
              radius='full'
              className='min-w-0 gap-0 px-1 sm:px-2'
            >
              <IconHeart
                className='animate-pulse'
                size={20}
              />
              <span className='flex size-4 items-center justify-center rounded-full bg-danger text-[8px] text-white'>
                {favoritesCount}
              </span>
            </Button>
          </NavbarItem>
        )}
        <div className='flex items-center gap-0.5 rounded-full border border-default-200/60 bg-content2/60 px-1 py-1 backdrop-blur-md sm:gap-1 sm:px-1.5'>
          <ButtonChangeTheme />
          <Button
            as='a'
            href='https://www.facebook.com/profile.php?id=61556943585357'
            target='_blank'
            rel='noopener noreferrer'
            className='bg-primary shadow-sm rounded-full'
            isIconOnly
            radius='full'
            size='sm'
          >
            <IconBrandFacebook
              className='text-white'
              size={20}
            />
          </Button>
          <Button
            as='a'
            href='https://www.instagram.com/vaivenestadias'
            target='_blank'
            rel='noopener noreferrer'
            className='bg-primary shadow-sm rounded-full'
            isIconOnly
            radius='full'
            size='sm'
          >
            <IconBrandInstagram
              className='text-white'
              size={20}
            />
          </Button>
        </div>
      </NavbarContent>
      {/* Menú móviles */}
      <NavbarMenu>
        <div className='grid grid-cols-2 gap-4 pt-6'>
          {mobileMenuItems.map(({ label, href, icon: Icon, isActive }) => (
            <NavbarMenuItem
              key={label}
              // With an odd number of entries, the last one fills its row.
              className='last:odd:col-span-2'
            >
              <Link
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex flex-col items-center gap-3 rounded-2xl p-5 text-center shadow-lg transition-transform active:scale-95 ${
                  isActive
                    ? 'bg-primary/10 shadow-primary/20 ring-2 ring-primary'
                    : 'bg-content1 shadow-default-200/70 dark:shadow-black/40'
                }`}
              >
                <span
                  className={`flex size-14 items-center justify-center rounded-full ${
                    isActive ? 'bg-primary/20' : 'bg-primary/10'
                  }`}
                >
                  <Icon
                    size={28}
                    className='text-primary'
                  />
                </span>
                <span className='text-sm font-semibold text-foreground'>
                  {label}
                </span>
              </Link>
            </NavbarMenuItem>
          ))}
        </div>
      </NavbarMenu>
    </Navbar>
  );

  // Only the home page makes an entrance, with a CSS animation (app/globals.css)
  // that runs from the first paint of the server HTML rather than after
  // JavaScript has hydrated, so the menu isn't late to show up.
  if (pathname !== '/') {
    return navbar;
  }

  return <div className='animate-menu-in'>{navbar}</div>;
};

export default Menu;

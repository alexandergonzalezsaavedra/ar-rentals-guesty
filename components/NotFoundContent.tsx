import Image from 'next/image';
import Link from 'next/link';
import { spaceGrotesk } from '@/lib/fonts';

// The body of the 404 page: shared by the global one (URLs that match no
// route) and the one shown when a unit is no longer in the catalog. Plain
// links rather than HeroUI buttons, so it also renders outside the providers.
const NotFoundContent = () => (
  <main className='flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center'>
    <Image
      src='/logo-positivo-vaiven.png'
      alt='Vaivén'
      width={160}
      height={60}
      className='h-auto w-40'
    />
    <p className='font-mono text-sm tracking-[0.2em] text-default-500 uppercase'>Error 404</p>
    <h1 className={`${spaceGrotesk.className} max-w-xl text-3xl font-bold text-balance text-foreground sm:text-5xl`}>
      No encontramos esta página
    </h1>
    <p className='max-w-md text-default-500'>
      Es posible que la dirección haya cambiado o que el alojamiento ya no esté disponible. Le ayudamos a seguir buscando.
    </p>
    <div className='flex flex-wrap justify-center gap-3'>
      <Link
        href='/alojamiento'
        className='rounded-full bg-primary px-6 py-3 font-bold text-white transition-opacity hover:opacity-90'
      >
        Ver alojamientos
      </Link>
      <Link
        href='/'
        className='rounded-full border border-default-300 px-6 py-3 font-bold text-foreground transition-colors hover:border-primary hover:text-primary'
      >
        Ir al inicio
      </Link>
    </div>
  </main>
);

export default NotFoundContent;

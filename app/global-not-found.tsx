import type { Metadata } from 'next';
import './globals.css';
import NotFoundContent from '@/components/NotFoundContent';
import { SITE_NAME } from '@/lib/site';

// 404 for any URL that matches no route. It renders outside the site's
// layouts (there are two root layouts, Spanish and English), so it brings its
// own styles and theme class. Enabled by experimental.globalNotFound in next.config.ts.
export const metadata: Metadata = {
  title: `Página no encontrada | ${SITE_NAME}`,
  description: 'La página que busca no existe o cambió de dirección.',
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html
      lang='es'
      className='light h-full bg-background text-foreground antialiased'
    >
      <body className='flex min-h-full flex-col'>
        <NotFoundContent />
      </body>
    </html>
  );
}

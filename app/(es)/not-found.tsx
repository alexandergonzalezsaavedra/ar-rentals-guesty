import Menu from '@/components/menu/Menu';
import NotFoundContent from '@/components/NotFoundContent';

// Shown when a page of the site calls notFound(), e.g. a unit that is no
// longer in the catalog. Unlike the global 404, it keeps the site's menu.
export default function NotFound() {
  return (
    <>
      <header className='sticky top-0 z-50'>
        <Menu />
      </header>
      <NotFoundContent />
    </>
  );
}

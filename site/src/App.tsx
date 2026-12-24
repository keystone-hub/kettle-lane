import { SiteFooter, SiteHeader } from '@kettle-lane/ui';
import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { BorrowCheck } from './pages/BorrowCheck';
import { BorrowDay } from './pages/BorrowDay';
import { BorrowDetails } from './pages/BorrowDetails';
import { BorrowDone } from './pages/BorrowDone';
import { Help } from './pages/Help';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ToolPage } from './pages/ToolPage';

export function App() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  // A new page: start at the top, and let a screen reader read the title.
  useEffect(() => {
    const title = document.querySelector('h1');
    document.title = `${title?.textContent ?? 'Page'} | Kettle Lane tool library`;
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
    title?.focus();
  }, [pathname]);

  return (
    <>
      <SiteHeader
        homeHref="#/"
        links={[
          { label: 'Tools', href: '#/', current: pathname === '/' },
          { label: 'Help', href: '#/help', current: pathname === '/help' },
        ]}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tools/:id" element={<ToolPage />} />
        <Route path="/borrow/:id/day" element={<BorrowDay />} />
        <Route path="/borrow/:id/details" element={<BorrowDetails />} />
        <Route path="/borrow/:id/check" element={<BorrowCheck />} />
        <Route path="/borrow/:id/done" element={<BorrowDone />} />
        <Route path="/help" element={<Help />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
    </>
  );
}

import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Jump to the top of the page on every route change.
 *
 * - Links with a hash (e.g. /#learning-paths) are left alone so the target
 *   section can scroll into view.
 * - Back/forward keeps the browser's own scroll restoration.
 * - The jump is instant: the site sets `scroll-behavior: smooth` on <html>,
 *   and a smooth scroll started while the next page is still rendering stops
 *   part-way down.
 */
export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash || navigationType === 'POP') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search, hash, navigationType]);

  return null;
}

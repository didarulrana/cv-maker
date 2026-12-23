import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation } from 'react-router-dom';

// Returns the location to render, cross-fading from the old page to the new one.
// Browsers without View Transitions switch at once (CSS adds a fade-in there).
export default function useSmoothLocation() {
  const location = useLocation();
  const [shown, setShown] = useState(location);

  useEffect(() => {
    if (location === shown) return;
    // A new CV getting its own URL is the same page: no fade and no scroll.
    const samePage = location.pathname === shown.pathname
      || Boolean(location.state?.draft && location.pathname.startsWith(`${shown.pathname}/`));
    const update = () => {
      flushSync(() => setShown(location));
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    if (document.startViewTransition && !samePage) {
      document.startViewTransition(update);
    } else {
      update();
    }
  }, [location, shown]);

  return shown;
}

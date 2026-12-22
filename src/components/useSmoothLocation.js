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
    const update = () => {
      flushSync(() => setShown(location));
      if (location.pathname !== shown.pathname) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    if (document.startViewTransition && location.pathname !== shown.pathname) {
      document.startViewTransition(update);
    } else {
      update();
    }
  }, [location, shown]);

  return shown;
}

import { useEffect } from 'react';
import { useNavigation } from 'react-router';

declare global {
  interface Window {
    /* From public/loader.js. Missing when that file did not load. */
    Loader?: { wait: () => void; hide: () => void };
  }
}

const SLOW = 300;

/* Shows the loader when the next page takes longer than a moment. */
export function PageLoader() {
  const { state, location, formMethod } = useNavigation();
  const next = state === 'loading' && !formMethod ? location.pathname : null;
  useEffect(() => {
    // Typing in search stays on the same page.
    if (!next || next === window.location.pathname) return;
    const timer = setTimeout(() => window.Loader?.wait(), SLOW);
    return () => {
      clearTimeout(timer);
      window.Loader?.hide();
    };
  }, [next]);
  return null;
}

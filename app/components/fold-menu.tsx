import { type ComponentProps, useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/* A menu that also opens before the page's script has loaded.
   It closes on Escape, on a click outside it and when the page changes. */
export function FoldMenu(props: ComponentProps<'details'>) {
  const ref = useRef<HTMLDetailsElement>(null);
  const { key } = useLocation();

  // Not on the first page: the menu may be open before the script has loaded.
  const lastKey = useRef(key);
  useEffect(() => {
    if (key === lastKey.current) return;
    lastKey.current = key;
    if (ref.current) ref.current.open = false;
  }, [key]);

  useEffect(() => {
    const close = (event: Event) => {
      const menu = ref.current;
      if (!menu?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== 'Escape') return;
        if (menu.contains(document.activeElement)) menu.querySelector('summary')?.focus();
        menu.open = false;
      } else if (!menu.contains(event.target as Node)) {
        menu.open = false;
      }
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  // "open" can differ from the server for the same reason as above.
  return <details ref={ref} suppressHydrationWarning {...props} />;
}

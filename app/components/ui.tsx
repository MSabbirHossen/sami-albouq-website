import type { ReactNode } from 'react';
import { Link } from 'react-router';

export const page = 'mx-auto max-w-page px-6 pt-12 pb-20';

export function Title({ children }: { children: string }) {
  return <title>{`${children} | Dr. Sami Albouq`}</title>;
}

/* A row with a name on the left and what it is on the right. Files open outside the app. */
export function RowLink({ to, name, note }: { to: string; name: string; note: string }) {
  const content = (
    <>
      <span className="font-medium">{name}</span>
      <span className="text-right text-moss">{note}</span>
    </>
  );
  const look = 'flex justify-between gap-4 border-t border-line py-3.25 no-underline';
  return to.startsWith('/files/') ? (
    <a className={look} href={to}>
      {content}
    </a>
  ) : (
    <Link className={look} to={to} viewTransition>
      {content}
    </Link>
  );
}

export function Fold({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className="fold" data-open={open}>
      <div>{children}</div>
    </div>
  );
}

/* Code and wide tables scroll inside themselves, also with the arrow keys. */
export function Code({ children, output }: { children: string; output?: boolean }) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard scroll it
    <pre className={output ? 'output' : 'code'} tabIndex={0}>
      {children}
    </pre>
  );
}

export function Wide({ label, children }: { label: string; children: ReactNode }) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard scroll it
    <section className="overflow-x-auto" aria-label={label} tabIndex={0}>
      {children}
    </section>
  );
}

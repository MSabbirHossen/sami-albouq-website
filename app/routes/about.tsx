import { useState } from 'react';
import { Fold, Title } from '~/components/ui';
import { readDocument } from '~/db.server';
import type { Route } from './+types/about';

export async function loader() {
  return readDocument('about');
}

type Entry = Route.ComponentProps['loaderData']['work'][number];
const rowLook = 'flex border-t border-line py-3';

export default function About({ loaderData: about }: Route.ComponentProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Title>About</Title>
      <h1 className="page-title mb-5">About Dr. Sami Albouq</h1>
      <p className="mb-6 max-w-[62ch] text-lg whitespace-pre-line">{about.intro}</p>
      <button className="button quiet no-print mb-12" type="button" onClick={() => window.print()}>
        Save as PDF
      </button>
      <div className="flex flex-wrap gap-x-16 gap-y-12">
        <Places name="Work" entries={about.work} size="flex-[3_1_min(420px,100%)]" />
        <Places name="Education" entries={about.education} size="flex-[2_1_min(320px,100%)]" />
      </div>
      {about.papers.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-3 text-[26px]">Selected research papers</h2>
          <ul className="max-w-[90ch]">
            {about.papers.map((paper) => (
              <li key={paper.entry} className="border-t border-line py-3 wrap-anywhere">
                {paper.entry}
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="mt-14 flex flex-wrap gap-x-16 gap-y-12">
        <Dated name="Supervised student projects" entries={about.projects} />
        <Dated name="Training and certificates" entries={about.training} />
      </div>
      {about.committees.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-3 hidden text-[26px] print:block">Committees</h2>
          <button
            className="button quiet no-print"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Hide committee work' : `Show committee work (${about.committees.length})`}
          </button>
          <Fold open={open}>
            <ul className="mt-5 list-disc pl-5">
              {about.committees.map((one) => (
                <li key={one.entry} className="py-1.5">
                  {one.entry}
                </li>
              ))}
            </ul>
          </Fold>
        </section>
      )}
    </>
  );
}

function Places({ name, entries, size }: { name: string; entries: Entry[]; size: string }) {
  if (!entries.length) return null;
  return (
    <section className={`min-w-0 ${size}`}>
      <h2 className="mb-3 text-[26px]">{name}</h2>
      <ul>
        {entries.map((one) => (
          <li key={one.year + one.entry + one.place} className={`${rowLook} flex-wrap gap-x-6`}>
            <span className="flex-[0_0_110px] text-moss">{one.year}</span>
            <span className="min-w-0 flex-[1_1_220px]">
              <strong className="font-medium">{one.entry}</strong>
              <br />
              <span className="text-moss">{one.place}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Dated({ name, entries }: { name: string; entries: Entry[] }) {
  if (!entries.length) return null;
  return (
    <section className="min-w-0 flex-[1_1_min(380px,100%)]">
      <h2 className="mb-3 text-[26px]">{name}</h2>
      <ul>
        {entries.map((one) => (
          <li key={one.year + one.entry} className={`${rowLook} gap-5`}>
            <span className="text-moss">{one.year}</span>
            <span className="min-w-0">{one.entry}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

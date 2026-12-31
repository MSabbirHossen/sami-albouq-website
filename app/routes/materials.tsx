import { useState } from 'react';
import { Link } from 'react-router';
import { Code, RowLink, Title } from '~/components/ui';
import { comingNote, getChapters, materials, sampleFolder } from '~/content.server';
import { labFolder } from '~/text';
import { weekName } from '~/weeks';
import type { Route } from './+types/materials';

export async function loader() {
  const [chapters, sample] = await Promise.all([getChapters(), sampleFolder()]);
  return {
    sample,
    chapters: chapters.map((one) => ({
      number: one.number,
      title: one.title,
      weeks: one.weeks ? weekName(one.weeks) : 'No weeks yet',
      files: materials(one),
      note: comingNote(one),
    })),
  };
}

export default function Materials({ loaderData: { chapters, sample } }: Route.ComponentProps) {
  return (
    <>
      <Title>Course materials</Title>
      <h1 className="section-title mb-8">Slides, labs and practice</h1>
      <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="min-w-0 flex-[999_1_min(520px,100%)]">
          {chapters.map((chapter) => (
            <section key={chapter.number} className="flex gap-6 pb-9">
              <div className="flex-[0_0_48px] text-[44px]/none font-light text-palm" aria-hidden>
                {chapter.number}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[21px]/[1.3]">
                  <Link to={`chapters/${chapter.number}`} viewTransition>
                    {chapter.title}
                  </Link>
                </h2>
                <p className="mt-0.5 mb-2.5 text-moss">{chapter.weeks}</p>
                {chapter.files.map((file) => (
                  <RowLink key={file.to} {...file} />
                ))}
                {!chapter.files.length && (
                  <p className="border-t border-line py-3 text-moss">{chapter.note}</p>
                )}
              </div>
            </section>
          ))}
        </div>
        <FolderHelper chapters={chapters.length} sample={sample} />
      </div>
    </>
  );
}

function FolderHelper({ chapters, sample }: { chapters: number; sample: string | null }) {
  const [name, setName] = useState('');
  const [chapter, setChapter] = useState(1);
  const folder = labFolder(chapter, name);
  return (
    <aside className="min-w-0 flex-[1_1_min(320px,100%)] rounded-panel bg-mist p-7">
      <h2 className="text-[21px]">Name your lab folder</h2>
      <p className="mt-2 mb-5 text-moss">Fill this in and copy the names exactly.</p>
      <label className="mb-3 block">
        <span className="mb-1 block">First and last name</span>
        <input
          className="field"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <label className="mb-1 block" htmlFor="chapter">
        Chapter
      </label>
      <select
        className="field mb-5"
        id="chapter"
        value={chapter}
        onChange={(event) => setChapter(Number(event.target.value))}
      >
        {Array.from({ length: chapters }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: chapters are numbers
          <option key={i}>{i + 1}</option>
        ))}
      </select>
      <Code>{`${folder}/
  lab/
    p1.java
    p2.java
  questions/
    q1.java
    q2.java`}</Code>
      <p className="mt-5">
        Zip the folder and submit{' '}
        <strong className="font-medium wrap-anywhere">{folder}.zip</strong>
      </p>
      <p className="mt-3 text-moss">If a question gives a class name, use that name instead.</p>
      {sample && (
        <a className="mt-2 inline-block py-2.5" href={sample}>
          Download a sample folder
        </a>
      )}
      <br />
      <Link className="inline-block py-2.5" to="submitting-labs" viewTransition>
        Read all the submission rules
      </Link>
    </aside>
  );
}

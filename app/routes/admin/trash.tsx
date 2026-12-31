import { eq } from 'drizzle-orm';
import { useState } from 'react';
import { useFetcher } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { Confirm } from '~/admin/dialog';
import { Head } from '~/admin/fields';
import { clientAction, type Result, shouldRevalidate } from '~/admin/result';
import { eraseFiles, listDeleted } from '~/admin/store.server';
import { db } from '~/db.server';
import { announcement, file, question } from '~/schema';
import { plural } from '~/text';
import type { Route } from './+types/trash';

export { clientAction, shouldRevalidate };

export const loader = () => listDeleted();

const shape = z.object({
  kind: z.enum(['file', 'question', 'announcement']),
  id: z.string(),
  restore: z.boolean(),
});

export async function action({ request }: Route.ActionArgs) {
  return act(request, shape, async ({ kind, id, restore }) => {
    // Only what is in the list can be erased, never something students still see.
    const item = (await listDeleted()).find((one) => one.kind === kind && one.id === id);
    if (!item) throw new Problem('This item is no longer here.');
    const back = { deletedAt: null };
    if (kind === 'file') {
      const [one] = await db.select().from(file).where(eq(file.id, id));
      if (restore) await db.update(file).set(back).where(eq(file.id, id));
      else await eraseFiles([one]);
      if (restore && !one.visible) return `${item.name} restored. It is hidden from students.`;
    } else {
      const table = kind === 'question' ? question : announcement;
      if (restore)
        await db
          .update(table)
          .set(back)
          .where(eq(table.id, Number(id)));
      else await db.delete(table).where(eq(table.id, Number(id)));
    }
    return `${item.name} ${restore ? 'restored' : 'deleted for good'}`;
  });
}

type Item = Route.ComponentProps['loaderData'][number];

export default function Trash({ loaderData: items }: Route.ComponentProps) {
  const fetcher = useFetcher<Result>();
  const [asking, setAsking] = useState<Item | null>(null);
  const busy = fetcher.state !== 'idle';
  const send = ({ kind, id }: Item, restore: boolean) =>
    fetcher.submit({ kind, id, restore }, { method: 'post', encType: 'application/json' });
  return (
    <>
      <Head
        title="Deleted items"
        text="Students cannot see these. Each one is removed for good 30 days after you delete it."
      />
      {items.map((item) => (
        <div
          key={item.kind + item.id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-4.5"
        >
          <div className="min-w-0 flex-[1_1_min(300px,100%)]">
            <strong className="text-lg font-medium wrap-anywhere">{item.name}</strong>
            <br />
            <span className="text-moss">
              {item.what}, {plural(item.days, 'day')} left
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="button quiet"
              type="button"
              aria-label={`Restore ${item.name}`}
              disabled={busy}
              onClick={() => send(item, true)}
            >
              Restore
            </button>
            <button
              className="button quiet danger"
              type="button"
              aria-label={`Delete ${item.name} for good`}
              disabled={busy}
              onClick={() => setAsking(item)}
            >
              Delete for good
            </button>
          </div>
        </div>
      ))}
      {!items.length && (
        <div className="fade-in rounded-panel bg-mist p-7">
          <strong className="text-lg font-medium">Nothing here</strong>
          <br />
          Files, questions and announcements you delete will wait here for 30 days.
        </div>
      )}
      <p className="mt-4 font-medium text-palm" role="status">
        {fetcher.data?.ok && !busy ? fetcher.data.message : ''}
      </p>
      {fetcher.data && !fetcher.data.ok && (
        <p className="font-medium text-brick" role="alert">
          {fetcher.data.error}
        </p>
      )}
      {asking && (
        <Confirm
          title={`Delete ${asking.name} for good?`}
          text="You cannot get it back after this."
          yes="Delete for good"
          no="Keep it"
          onYes={() => {
            send(asking, false);
            setAsking(null);
          }}
          onNo={() => setAsking(null)}
        />
      )}
    </>
  );
}

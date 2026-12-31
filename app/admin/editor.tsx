import { useEffect, useRef, useState } from 'react';
import { useFetcher } from 'react-router';
import type { Result } from './result';

/* The state of one form: what is typed, whether it is saved, and what the server said. */
export function useEditor<T>(saved: T, note = '') {
  const fetcher = useFetcher<Result>();
  const [value, setValue] = useState(saved);
  const [touched, setTouched] = useState(false);
  const [answer, setAnswer] = useState<Result | null>(note ? { ok: true, message: note } : null);
  const sent = useRef<T | null>(null);
  const latest = useRef({ value, saved });
  latest.current = { value, saved };
  const busy = fetcher.state !== 'idle';

  useEffect(() => {
    if (fetcher.state !== 'idle' || !fetcher.data) return;
    setAnswer(fetcher.data);
    // By now the page has loaded again, so "saved" is what the server holds.
    // Anything typed while it was saving stays, and is still unsaved.
    if (fetcher.data.ok && sent.current === latest.current.value) {
      setValue(latest.current.saved);
      setTouched(false);
    }
  }, [fetcher.state, fetcher.data]);

  return {
    value,
    busy,
    answer,
    dirty: touched,
    change(next: T) {
      setValue(next);
      setTouched(true);
      setAnswer(null);
    },
    /* Without a payload it sends what is typed. */
    save(payload: unknown = value) {
      sent.current = value;
      setAnswer(null);
      fetcher.submit(payload as FormData, {
        method: 'post',
        encType: payload instanceof FormData ? 'multipart/form-data' : 'application/json',
      });
    },
  };
}

export type Editor = Pick<ReturnType<typeof useEditor>, 'busy' | 'answer' | 'dirty'>;

export function Answer({ editor }: { editor: Editor }) {
  const { answer, busy } = editor;
  return (
    <>
      <span className="font-medium text-palm" role="status">
        {busy ? 'Saving' : answer?.ok ? answer.message : ''}
      </span>
      {answer && !answer.ok && (
        <span className="basis-full font-medium text-brick" role="alert">
          {answer.error}
        </span>
      )}
    </>
  );
}

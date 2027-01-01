import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { useBeforeUnload, useBlocker, useFetcher } from 'react-router';
import { Dialog } from './dialog';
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

/* Asks before leaving with unsaved changes. "what" completes "Save your changes to …?" */
export function LeaveGuard({
  editor,
  what,
  onSave,
}: {
  editor: Editor;
  what: string;
  onSave: () => void;
}) {
  const { dirty, busy, answer } = editor;
  const [saving, setSaving] = useState(false);
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      dirty && currentLocation.pathname !== nextLocation.pathname,
  );
  useBeforeUnload(
    useCallback(
      (event) => {
        if (dirty) event.preventDefault();
      },
      [dirty],
    ),
  );
  useEffect(() => {
    if (!saving || busy || !answer) return;
    setSaving(false);
    if (blocker.state !== 'blocked') return;
    if (answer.ok) blocker.proceed();
    else blocker.reset(); // stay, so the reason can be read and fixed
  }, [saving, busy, answer, blocker]);

  if (blocker.state !== 'blocked') return null;
  return (
    <Dialog title={`Save your changes to ${what}?`} onClose={() => blocker.reset()}>
      <p className="mb-6">If you leave without saving, your changes are lost.</p>
      <div className="flex flex-wrap gap-3">
        <button
          className="button"
          type="button"
          disabled={saving}
          onClick={() => {
            setSaving(true);
            onSave();
          }}
        >
          Save
        </button>
        <button className="button quiet" type="button" onClick={() => blocker.proceed()}>
          Leave without saving
        </button>
      </div>
    </Dialog>
  );
}

/* A form with its save button, the server's answer and the question before leaving. */
export function EditorForm({
  editor,
  what,
  onSave,
  button,
  more,
  className,
  children,
}: {
  editor: Editor;
  what: string;
  onSave: () => void;
  button: string;
  more?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <form
      className={className}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      {children}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button className="button" type="submit" disabled={editor.busy}>
          {button}
        </button>
        {more}
        <Answer editor={editor} />
      </div>
      <LeaveGuard editor={editor} what={what} onSave={onSave} />
    </form>
  );
}

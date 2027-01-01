import { type ReactNode, useEffect, useId, useRef } from 'react';

export function Dialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h2 className="mb-2.5 text-2xl/[1.25] wrap-anywhere" id={id}>
        {title}
      </h2>
      {children}
    </dialog>
  );
}

/* Asks before something is deleted. */
export function Confirm({
  title,
  text,
  yes,
  no,
  busy,
  onYes,
  onNo,
}: {
  title: string;
  text: string;
  yes: string;
  no: string;
  busy?: boolean;
  onYes: () => void;
  onNo: () => void;
}) {
  return (
    <Dialog title={title} onClose={onNo}>
      <p className="mb-6 wrap-anywhere">{text}</p>
      <div className="flex flex-wrap gap-3">
        <button className="button danger" type="button" disabled={busy} onClick={onYes}>
          {yes}
        </button>
        <button className="button quiet" type="button" onClick={onNo}>
          {no}
        </button>
      </div>
    </Dialog>
  );
}

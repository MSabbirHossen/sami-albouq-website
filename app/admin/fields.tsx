import { type ReactNode, useId } from 'react';
import { Link } from 'react-router';
import { Title } from '~/components/ui';

export function Head({
  title,
  text,
  back,
  children,
}: {
  title: string;
  text?: string;
  back?: { to: string; name: string };
  children?: ReactNode;
}) {
  return (
    <>
      <Title>{`${title}, admin`}</Title>
      {back && (
        <Link className="inline-block py-2.5" to={back.to} viewTransition>
          {back.name}
        </Link>
      )}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h1 className="text-[32px]/[1.2] tracking-[-0.01em]">{title}</h1>
          {text && <p className="mt-1.5 max-w-[62ch] text-moss">{text}</p>}
        </div>
        {children}
      </div>
    </>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  hint?: string;
  code?: boolean;
  type?: string;
};

export function Field({ label, value, onChange, rows, hint, code, type }: FieldProps) {
  const id = useId();
  const field = {
    id,
    className: `field ${code ? 'font-mono text-[15px]/[1.6]' : ''} ${rows ? 'resize-y' : ''}`,
    'aria-describedby': hint ? `${id}-hint` : undefined,
    value,
    onChange: (event: { target: { value: string } }) => onChange(event.target.value),
  };
  return (
    <div>
      <label className="mb-1 block" htmlFor={id}>
        {label}
      </label>
      {rows ? (
        <textarea {...field} rows={rows} spellCheck={!code} />
      ) : (
        <input {...field} type={type} />
      )}
      {hint && (
        <span className="text-moss" id={`${id}-hint`}>
          {hint}
        </span>
      )}
    </div>
  );
}

/* A field in a row. Its name is read out, but not drawn. */
export function Cell({
  label,
  value,
  onChange,
  className = '',
  placeholder,
  list,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  list?: string;
}) {
  return (
    <input
      className={`field ${className}`}
      aria-label={label}
      placeholder={placeholder}
      list={list}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label className="mb-1 block" htmlFor={id}>
        {label}
      </label>
      <select
        className="field"
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </div>
  );
}

export function Choice<T extends string>({
  label,
  name,
  value,
  options,
  onChange,
}: {
  label: string;
  name: string;
  value: T;
  options: { id: T; text: string; off?: boolean }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1">{label}</legend>
      {options.map((option) => (
        <label key={option.id} className="flex min-h-11 items-center gap-2.5">
          <input
            className="size-5 accent-palm"
            type="radio"
            name={name}
            checked={value === option.id}
            disabled={option.off}
            onChange={() => onChange(option.id)}
          />
          {option.text}
        </label>
      ))}
    </fieldset>
  );
}

export function Tabs({
  label,
  names,
  current,
  onPick,
}: {
  label: string;
  names: string[];
  current: number;
  onPick: (index: number) => void;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields
    <div className="mb-6 flex flex-wrap gap-1.5" role="group" aria-label={label}>
      {names.map((name, i) => (
        <button
          key={name}
          className={`rounded-control px-4.5 py-3 font-medium ${
            i === current ? 'bg-palm text-white' : 'bg-mist hover:bg-leaf'
          }`}
          type="button"
          aria-pressed={i === current}
          onClick={() => onPick(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

/* A new list with one item changed. */
export const put = <T,>(list: T[], index: number, part: Partial<T>): T[] =>
  list.map((item, i) => (i === index ? { ...item, ...part } : item));

export const without = <T,>(list: T[], index: number): T[] => list.filter((_, i) => i !== index);

export const row = 'flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line py-2.5';

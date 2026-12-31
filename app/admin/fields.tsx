import { type ReactNode } from 'react';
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

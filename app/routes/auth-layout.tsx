import { Link, Outlet } from 'react-router';
import { Mark } from '~/components/logo';

export default function AuthLayout() {
  return (
    <div className="flex min-h-dvh flex-wrap">
      <header
        className="flex-[1_1_380px] bg-palm p-[clamp(28px,5vw,64px)] text-white"
        data-logo-area
      >
        <p
          data-logo
          className="flex flex-col items-start gap-[.6em] text-[clamp(28px,3.4vw,44px)]/[1.15] font-medium tracking-[-0.02em]"
        >
          <Mark className="h-[2em]" />
          Dr. Sami Albouq
        </p>
        <p className="mt-3 text-pale-palm">Site admin</p>
      </header>
      <main className="min-w-0 flex-[1_1_480px] p-[clamp(28px,5vw,64px)]">
        <div className="max-w-105">
          <Outlet />
          <Link className="mt-3 inline-block py-2.5" to="/" viewTransition>
            Go to the student site
          </Link>
        </div>
      </main>
    </div>
  );
}

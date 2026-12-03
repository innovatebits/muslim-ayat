import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-20 sm:px-8" id="main-content">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72907b]">404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight text-[var(--green)]">Page not found</h1>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">
        The page you are looking for does not exist or is not available on this deployment. The Quran reader is
        always available.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="rounded-full bg-[var(--green)] px-5 py-2.5 text-sm font-medium text-white" href="/quran">
          Open the Quran
        </Link>
        <Link className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-[var(--green)]" href="/">
          Go home
        </Link>
      </div>
    </main>
  );
}

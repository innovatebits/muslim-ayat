"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: Readonly<{ error: Error & { digest?: string }; reset: () => void }>) {
  return (
    <main className="mx-auto max-w-2xl px-5 py-20 sm:px-8" id="main-content">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72907b]">Something went wrong</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight text-[var(--green)]">We could not load this page</h1>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">
        Please try again. If the problem continues, you can still read the Quran, which does not depend on your account.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          className="rounded-full bg-[var(--green)] px-5 py-2.5 text-sm font-medium text-white"
          onClick={() => reset()}
          type="button"
        >
          Try again
        </button>
        <Link className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-[var(--green)]" href="/quran">
          Open the Quran
        </Link>
      </div>
    </main>
  );
}

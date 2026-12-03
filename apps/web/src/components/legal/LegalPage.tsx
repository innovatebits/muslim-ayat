import type { ReactNode } from "react";
import { isPlaceholder, legalConfig } from "../../lib/legal-config";

export function LegalPage({ title, intro, children }: Readonly<{ title: string; intro: string; children: ReactNode }>) {
  const hasPlaceholders = [legalConfig.entityName, legalConfig.supportEmail, legalConfig.jurisdiction].some(isPlaceholder);
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8" id="main-content">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72907b]">Legal</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight text-[var(--green)]">{title}</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">Last updated: {legalConfig.lastUpdated}</p>
      <p className="mt-5 text-base leading-7 text-[var(--muted)]">{intro}</p>
      <p className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950" role="note">
        Draft pending legal review. This text describes how the service currently works and has not been reviewed by a
        lawyer.
        {hasPlaceholders ? " Items in square brackets are placeholders that must be completed before launch." : null}
      </p>
      <div className="mt-8 space-y-8 text-[15px] leading-7">{children}</div>
    </main>
  );
}

export function LegalSection({ title, children }: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight text-[var(--green)]">{title}</h2>
      <div className="mt-3 space-y-3 text-[var(--muted)]">{children}</div>
    </section>
  );
}

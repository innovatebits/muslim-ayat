import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentSources } from "@/components/quran/ContentSources";
import { isFeatureEnabled } from "@/lib/features";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `${siteConfig.name} is a Quran-first reading experience. Learn about our mission, principles and content sources.`,
};

const principles = [
  {
    title: "The Quran is always free to access",
    body: "Reading never requires an account. Accounts only add personal features that are saved to you, such as bookmarks, notes and synced progress.",
  },
  {
    title: "The Arabic text is treated as sacred",
    body: "We do not generate, paraphrase or silently change the Quran text. Every dataset records its source, edition and version, and changes must pass structural checks before release.",
  },
  {
    title: "Honest attribution",
    body: "Translations, transliteration, tafsir and recitations are distinct works by their own authors. We show their source and edition, and we say plainly where rights review is not yet complete.",
  },
  {
    title: "Works without relying on an account service",
    body: "Public reading does not depend on our account database, and pages you have opened can be read again offline.",
  },
];

export default function AboutPage() {
  if (!isFeatureEnabled("pageAbout")) notFound();
  const faqEnabled = isFeatureEnabled("pageFaq");

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8" id="main-content">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72907b]">About</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight text-[var(--green)]">About {siteConfig.name}</h1>
      <p className="mt-5 text-base leading-7 text-[var(--muted)]">
        {siteConfig.name} is a Quran-first space to read, listen to and learn. We aim to make the Quran easy to open
        on any device, with careful sourcing and clear attribution, and to add study tools gradually and only after
        they meet our quality and rights checks.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--green)]">What you can do today</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-[var(--muted)]">
          <li>Read all 114 surahs and browse by juz, in Mushaf-style or continuous layouts.</li>
          <li>Read with an English translation and transliteration, and open tafsir and word-by-word glosses where available.</li>
          <li>Search surah names and ayah text, and listen to streamed recitation.</li>
          <li>Adjust the reader to your preference, and read previously opened pages offline.</li>
          <li>Optionally sign in to save bookmarks, notes and your reading position.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--green)]">Our principles</h2>
        <dl className="mt-4 space-y-5">
          {principles.map((item) => (
            <div key={item.title}>
              <dt className="font-medium text-[var(--green)]">{item.title}</dt>
              <dd className="mt-1 text-[15px] leading-7 text-[var(--muted)]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--green)]">Content sources</h2>
        <p className="mt-3 text-[15px] leading-7 text-[var(--muted)]">
          Every resource below lists its source, edition and attribution. Rights review for these resources is
          currently recorded as unreviewed, so no clearance is claimed. See the{" "}
          <Link className="underline" href="/disclaimer">
            Content disclaimer
          </Link>
          .
        </p>
        <div className="mt-5">
          <ContentSources />
        </div>
      </section>

      <section className="mt-10 text-[15px] leading-7 text-[var(--muted)]">
        <p>
          Questions? {faqEnabled ? (
            <>
              Read the{" "}
              <Link className="underline" href="/faq">
                FAQ
              </Link>
              .{" "}
            </>
          ) : null}
          See how we handle data in the{" "}
          <Link className="underline" href="/privacy">
            Privacy Policy
          </Link>
          .
        </p>
      </section>
    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AyahAudioPlayer } from "@/components/audio/AyahAudioPlayer";
import type { QuranReaderSurah, QuranSurahSummary } from "@qiraathub/quran-data/reader";
import { PersonalAyahControls } from "./PersonalAyahControls";
import { StudyAid } from "./StudyAid";
import { useReaderPreferences } from "./ReaderPreferences";
import { featureFlags } from "@/lib/features";

type SurahReaderProps = {
  surah: QuranReaderSurah;
  previousSurah?: QuranSurahSummary;
  nextSurah?: QuranSurahSummary;
};

export function SurahReader({ surah, previousSurah, nextSurah }: SurahReaderProps) {
  const { preferences } = useReaderPreferences();
  const [selectedAyah, setSelectedAyah] = useState(1);
  const isMushaf = featureFlags.mushafLayout && preferences.readingMode === "mushaf";
  const arabicSize = preferences.arabicFontSize === "large" ? "text-4xl" : "text-3xl";
  const headerImage =
    surah.number > 1 ? `/surah-headers/surah-${String(surah.number).padStart(3, "0")}.svg` : null;

  function navigateToAyah(ayahNumber: number) {
    setSelectedAyah(ayahNumber);
    document.getElementById(`ayah-${ayahNumber}`)?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#ayah-${ayahNumber}`);
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const ayahNumber = Number(window.location.hash.match(/^#ayah-(\d+)$/u)?.[1]);
      const isValidAyah =
        Number.isInteger(ayahNumber) && ayahNumber >= 1 && ayahNumber <= surah.ayahs.length;
      setSelectedAyah(isValidAyah ? ayahNumber : 1);
      if (isValidAyah) {
        document.getElementById(`ayah-${ayahNumber}`)?.scrollIntoView({ block: "start" });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [surah]);

  return (
    <div className="surah-reader">
      <div className="surah-reader__heading">
        <div>
          {isMushaf && featureFlags.surahHeaders && headerImage ? (
            <Image
              alt=""
              aria-hidden="true"
              className="mx-auto mb-4 mt-3 h-auto w-full max-w-[28rem]"
              height={205}
              loading="eager"
              src={headerImage}
              width={455}
            />
          ) : null}
          <h1 className="surah-reader__title">
            {surah.nameTransliteration}
          </h1>
          <p className="surah-reader__count">{surah.ayahCount} ayahs</p>
          {surah.nameArabic ? (
            <p className="arabic mt-2 text-2xl text-[var(--muted)]" dir="rtl" lang="ar">
              {surah.nameArabic}
            </p>
          ) : null}
        </div>
        <div className="surah-reader__actions">
          <label className="sr-only" htmlFor="jump-to-ayah">
            Jump to ayah
          </label>
          <select
            className="reader-select"
            id="jump-to-ayah"
            onChange={(event) => navigateToAyah(Number(event.currentTarget.value))}
            value={selectedAyah}
          >
            {surah.ayahs.map((ayah) => (
              <option key={ayah.number} value={ayah.number}>
                Ayah {ayah.number}
              </option>
            ))}
          </select>
          {featureFlags.readerPreferences ? (
            <Link className="button-secondary" href="/settings">Reading settings</Link>
          ) : null}
        </div>
      </div>

      <nav aria-label="Surah navigation" className="surah-navigation">
        {previousSurah ? (
          <Link aria-label={`Previous surah: ${previousSurah.nameTransliteration}`} className="surah-navigation__link" href={`/surah/${previousSurah.number}`}>
            <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 20 20">
              <path d="M16 10H5m4-4-4 4 4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
            </svg>
            {previousSurah.nameTransliteration}
          </Link>
        ) : (
          <span />
        )}
        {nextSurah ? (
          <Link aria-label={`Next surah: ${nextSurah.nameTransliteration}`} className="surah-navigation__link" href={`/surah/${nextSurah.number}`}>
            {nextSurah.nameTransliteration}
            <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 20 20">
              <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
            </svg>
          </Link>
        ) : null}
      </nav>

      {featureFlags.audio ? (
        <AyahAudioPlayer
          ayahCount={surah.ayahCount}
          ayahNumber={selectedAyah}
          onAyahChange={navigateToAyah}
          surahNumber={surah.number}
        />
      ) : null}
      {(featureFlags.bookmarks || featureFlags.notes || featureFlags.readingProgress) ? (
        <PersonalAyahControls ayahNumber={selectedAyah} surahNumber={surah.number} />
      ) : null}

      <div
        className={
          isMushaf ? "reader-content mushaf-page" : "reader-content reader-content--continuous"
        }
        data-reading-mode={preferences.readingMode}
      >
        {surah.ayahs.map((ayah) => (
          <article
            aria-label={`Ayah ${ayah.number}`}
            className={
              isMushaf ? "ayah-card ayah-card--mushaf" : "ayah-card"
            }
            data-selected={ayah.number === selectedAyah}
            id={`ayah-${ayah.number}`}
            key={ayah.number}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="ayah-number grid size-8 place-items-center rounded-full text-xs font-semibold">
                {ayah.number}
              </span>
              <a
                aria-label={`Link to ayah ${ayah.number}`}
                className="text-xs text-[var(--muted)] hover:text-[var(--green)]"
                href={`#ayah-${ayah.number}`}
              >
                {surah.number}:{ayah.number}
              </a>
            </div>
            <p
              className={`arabic ${arabicSize} surah-reader__arabic text-right leading-[2.1] text-[var(--brand)] sm:leading-[2.2]`}
              dir="rtl"
              lang="ar"
            >
              {ayah.textUthmani}
            </p>
            {featureFlags.transliteration && preferences.showTransliteration && ayah.transliteration ? (
              <p className="surah-reader__transliteration" lang="en-Latn">
                {ayah.transliteration}
              </p>
            ) : null}
            {featureFlags.translations && preferences.translationId !== "none" && ayah.translation ? (
              <p className="surah-reader__translation">
                {ayah.translation}
              </p>
            ) : null}
            {(featureFlags.tafsir || featureFlags.wordByWord) ? (
              <StudyAid ayahNumber={ayah.number} surahNumber={surah.number} />
            ) : null}
          </article>
        ))}
      </div>

      <nav aria-label="Surah navigation" className="surah-navigation surah-navigation--bottom">
        {previousSurah ? (
          <Link className="surah-navigation__link" href={`/surah/${previousSurah.number}`}>
            <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 20 20">
              <path d="M16 10H5m4-4-4 4 4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
            </svg>
            Previous surah
          </Link>
        ) : (
          <span />
        )}
        {nextSurah ? (
          <Link className="surah-navigation__link" href={`/surah/${nextSurah.number}`}>
            Next surah
            <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 20 20">
              <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
            </svg>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
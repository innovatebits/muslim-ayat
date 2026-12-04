"use client";

import { useState } from "react";
import { AyahAudioPlayer } from "@/components/audio/AyahAudioPlayer";
import type { QuranSurahSummary } from "@qiraathub/quran-data/reader";

type HomeQuickRecitationProps = {
  surah: Pick<QuranSurahSummary, "number" | "nameTransliteration" | "ayahCount">;
};

export function HomeQuickRecitation({ surah }: HomeQuickRecitationProps) {
  const [ayahNumber, setAyahNumber] = useState(1);

  return (
    <AyahAudioPlayer
      ayahCount={surah.ayahCount}
      ayahNumber={ayahNumber}
      onAyahChange={setAyahNumber}
      surahNumber={surah.number}
      title={`Start with ${surah.nameTransliteration}`}
    />
  );
}
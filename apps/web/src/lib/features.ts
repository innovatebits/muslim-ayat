/**
 * Central feature-flag registry.
 *
 * - Flags are build-time public configuration (`NEXT_PUBLIC_FEATURE_*`). Changing one requires a rebuild
 *   and redeploy. They are product availability switches, not authorization; Supabase RLS still applies.
 * - Each env var MUST be read as a static `process.env.NEXT_PUBLIC_*` member expression: Next.js only
 *   inlines statically referenced variables into client bundles. Do not build the names dynamically.
 * - Core Quran reading, Arabic text and legal pages are not flags. See `protectedCapabilities`.
 * - Never put secrets in a `NEXT_PUBLIC_*` variable.
 */

const TRUE_VALUES = new Set(["true", "1", "yes", "on"]);
const FALSE_VALUES = new Set(["false", "0", "no", "off"]);

/**
 * Parses a flag value. Unset, empty or unrecognised values fall back to the default so a typo can
 * never silently flip a capability.
 */
export function parseFlag(value: string | undefined, defaultValue: boolean): boolean {
  if (value === undefined) return defaultValue;
  const normalized = value.trim().toLowerCase();
  if (TRUE_VALUES.has(normalized)) return true;
  if (FALSE_VALUES.has(normalized)) return false;
  return defaultValue;
}

/** Capabilities that must never be switchable off (ADR-001). Used by tests and documentation. */
export const protectedCapabilities = [
  "quranReader",
  "arabicText",
  "surahNavigation",
  "juzNavigation",
  "legalPages",
] as const;

export type ProtectedCapability = (typeof protectedCapabilities)[number];

export function buildFeatureFlags(env: Record<string, string | undefined>) {
  return {
    // Content and reader capabilities.
    translations: parseFlag(env.translations, true),
    mushafLayout: parseFlag(env.mushafLayout, true),
    surahHeaders: parseFlag(env.surahHeaders, true),
    transliteration: parseFlag(env.transliteration, true),
    tafsir: parseFlag(env.tafsir, true),
    wordByWord: parseFlag(env.wordByWord, true),
    search: parseFlag(env.search, true),
    audio: parseFlag(env.audio, true),
    offline: parseFlag(env.offline, true),

    // Personalisation.
    bookmarks: parseFlag(env.bookmarks, true),
    notes: parseFlag(env.notes, true),
    readingProgress: parseFlag(env.readingProgress, true),
    readerPreferences: parseFlag(env.readerPreferences, true),
    accountProfile: parseFlag(env.accountProfile, true),

    // Authentication methods and providers.
    authEmailPassword: parseFlag(env.authEmailPassword, true),
    authPasswordReset: parseFlag(env.authPasswordReset, true),
    authEmailOtp: parseFlag(env.authEmailOtp, true),
    authMagicLink: parseFlag(env.authMagicLink, true),
    authGoogle: parseFlag(env.authGoogle, true),
    authMicrosoft: parseFlag(env.authMicrosoft, true),
    authFacebook: parseFlag(env.authFacebook, true),

    // Public site pages. Default OFF until each page ships, so navigation never links to a missing route.
    pageAbout: parseFlag(env.pageAbout, false),
    pageFaq: parseFlag(env.pageFaq, false),
    pageContact: parseFlag(env.pageContact, false),
    pageSponsor: parseFlag(env.pageSponsor, false),
    pageCareers: parseFlag(env.pageCareers, false),
    pageInternships: parseFlag(env.pageInternships, false),
    pageChangelog: parseFlag(env.pageChangelog, false),
    // Site-wide announcement banner. Default OFF; also needs an announcement in announcement-config.ts.
    announcementBanner: parseFlag(env.announcementBanner, false),

    // Cookieless analytics. Default OFF; also requires a valid public token.
    analytics: parseFlag(env.analytics, false),
  } as const;
}

export const featureFlags = buildFeatureFlags({
  translations: process.env.NEXT_PUBLIC_FEATURE_TRANSLATIONS,
  mushafLayout: process.env.NEXT_PUBLIC_FEATURE_MUSHAF_LAYOUT,
  surahHeaders: process.env.NEXT_PUBLIC_FEATURE_SURAH_HEADERS,
  transliteration: process.env.NEXT_PUBLIC_FEATURE_TRANSLITERATION,
  tafsir: process.env.NEXT_PUBLIC_FEATURE_TAFSIR,
  wordByWord: process.env.NEXT_PUBLIC_FEATURE_WORD_BY_WORD,
  search: process.env.NEXT_PUBLIC_FEATURE_SEARCH,
  audio: process.env.NEXT_PUBLIC_FEATURE_AUDIO,
  offline: process.env.NEXT_PUBLIC_FEATURE_OFFLINE,
  bookmarks: process.env.NEXT_PUBLIC_FEATURE_BOOKMARKS,
  notes: process.env.NEXT_PUBLIC_FEATURE_NOTES,
  readingProgress: process.env.NEXT_PUBLIC_FEATURE_READING_PROGRESS,
  readerPreferences: process.env.NEXT_PUBLIC_FEATURE_READER_PREFERENCES,
  accountProfile: process.env.NEXT_PUBLIC_FEATURE_ACCOUNT_PROFILE,
  authEmailPassword: process.env.NEXT_PUBLIC_FEATURE_AUTH_EMAIL_PASSWORD,
  authPasswordReset: process.env.NEXT_PUBLIC_FEATURE_AUTH_PASSWORD_RESET,
  authEmailOtp: process.env.NEXT_PUBLIC_FEATURE_AUTH_EMAIL_OTP,
  authMagicLink: process.env.NEXT_PUBLIC_FEATURE_AUTH_MAGIC_LINK,
  authGoogle: process.env.NEXT_PUBLIC_FEATURE_AUTH_GOOGLE,
  authMicrosoft: process.env.NEXT_PUBLIC_FEATURE_AUTH_MICROSOFT,
  authFacebook: process.env.NEXT_PUBLIC_FEATURE_AUTH_FACEBOOK,
  pageAbout: process.env.NEXT_PUBLIC_FEATURE_PAGE_ABOUT,
  pageFaq: process.env.NEXT_PUBLIC_FEATURE_PAGE_FAQ,
  pageContact: process.env.NEXT_PUBLIC_FEATURE_PAGE_CONTACT,
  pageSponsor: process.env.NEXT_PUBLIC_FEATURE_PAGE_SPONSOR,
  pageCareers: process.env.NEXT_PUBLIC_FEATURE_PAGE_CAREERS,
  pageInternships: process.env.NEXT_PUBLIC_FEATURE_PAGE_INTERNSHIPS,
  pageChangelog: process.env.NEXT_PUBLIC_FEATURE_PAGE_CHANGELOG,
  announcementBanner: process.env.NEXT_PUBLIC_FEATURE_ANNOUNCEMENT_BANNER,
  analytics: process.env.NEXT_PUBLIC_FEATURE_ANALYTICS,
});

export type FeatureFlag = keyof typeof featureFlags;

export function isFeatureEnabled(feature: FeatureFlag) {
  return featureFlags[feature];
}

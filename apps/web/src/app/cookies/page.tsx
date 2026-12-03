import type { Metadata } from "next";
import { LegalPage, LegalSection } from "../../components/legal/LegalPage";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Cookies and Storage",
  description: `How ${siteConfig.name} uses cookies and browser storage.`,
};

export default function CookiesPage() {
  return (
    <LegalPage
      intro={`This notice explains what ${siteConfig.name} stores in your browser. We do not currently use advertising or analytics cookies.`}
      title="Cookies and Storage Notice"
    >
      <LegalSection title="What we store">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Sign-in session (cookies, only if you sign in):</strong> keeps you signed in. Required for
            account features.
          </li>
          <li>
            <strong>Reader preferences (local storage):</strong> remembers layout, translation and font choices on your device.
          </li>
          <li>
            <strong>Offline content (cache and IndexedDB):</strong> saves Quran pages you have viewed so they work
            offline, and, if you are signed in, queues personal changes until they sync.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Why there is no consent banner">
        <p>
          The items above are used only to provide features you request. We do not currently set analytics or
          advertising cookies. If we add any, we will update this page and request consent where required.
          [Whether a banner is legally required depends on your audience&apos;s location and needs legal review.]
        </p>
      </LegalSection>

      <LegalSection title="Managing storage">
        <p>
          You can clear cookies, site data and caches in your browser settings. Doing so will sign you out and remove
          locally saved preferences and offline content.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

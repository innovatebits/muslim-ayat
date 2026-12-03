import type { Metadata } from "next";
import { LegalPage, LegalSection } from "../../components/legal/LegalPage";
import { legalConfig } from "../../lib/legal-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms for using ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <LegalPage
      intro={`These terms govern your use of ${siteConfig.name}, operated by ${legalConfig.entityName}. By using the service you agree to them.`}
      title="Terms of Use"
    >
      <LegalSection title="The service">
        <p>
          {siteConfig.name} is a Quran reading service. Reading is available without an account. An account is needed
          only for personal features such as bookmarks, notes and synced progress.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <ul className="list-disc space-y-1 pl-5">
          <li>Do not attempt to disrupt, overload or gain unauthorised access to the service or other users&apos; data.</li>
          <li>Do not scrape the service in a way that degrades it for others.</li>
          <li>Do not use the service for unlawful purposes.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Your account and notes">
        <p>
          Keep your sign-in methods secure. You are responsible for notes you write and must not store content you
          have no right to store. Your notes are private to your account.
        </p>
      </LegalSection>

      <LegalSection title="Quran text, translations and recitations">
        <p>
          Content is provided from third-party sources and remains subject to its owners&apos; rights. Read the{" "}
          <a className="underline" href="/disclaimer">
            Content disclaimer
          </a>{" "}
          for source, accuracy and rights information. Do not copy or redistribute content in ways the original rights
          holders do not allow.
        </p>
      </LegalSection>

      <LegalSection title="Availability and changes">
        <p>
          We may change, suspend or remove features at any time, including optional features. We aim to keep Quran
          reading available but do not guarantee uninterrupted service.
        </p>
      </LegalSection>

      <LegalSection title="No warranty and limitation of liability">
        <p>
          The service is provided &quot;as is&quot;. To the extent permitted by law, we are not liable for indirect or
          consequential loss arising from use of the service. [Exact limitation wording to be confirmed by legal review.]
        </p>
      </LegalSection>

      <LegalSection title="Governing law and contact">
        <p>
          Governing jurisdiction: {legalConfig.jurisdiction}. Questions about these terms: {legalConfig.supportEmail}.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

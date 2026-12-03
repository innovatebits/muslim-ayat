import type { Metadata } from "next";
import { LegalPage, LegalSection } from "../../components/legal/LegalPage";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Content Disclaimer",
  description: `Sources, attribution and limits of the content shown in ${siteConfig.name}.`,
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      intro={`${siteConfig.name} presents the Quran and related materials from third-party sources. This page explains what that means for accuracy and rights.`}
      title="Content Disclaimer"
    >
      <LegalSection title="Quran text">
        <p>
          The Arabic text is shown from a recorded source and edition and is not generated, paraphrased or silently
          changed by us. Despite structural checks, errors can occur. For recitation or study, please verify against a
          trusted printed mushaf and consult qualified scholars.
        </p>
      </LegalSection>

      <LegalSection title="Translations, transliteration, tafsir and word glosses">
        <p>
          These are human works distinct from the Quran text. They reflect their authors&apos; understanding, are not
          authoritative rulings and have not been independently reviewed by scholars on this service.
        </p>
      </LegalSection>

      <LegalSection title="Recitation audio">
        <p>
          Audio is streamed from a third-party provider. The reciters and their recordings remain the property of
          their rights holders, and availability depends on that provider.
        </p>
      </LegalSection>

      <LegalSection title="Rights and attribution status">
        <p>
          Each resource lists its source, edition and attribution on the reader pages under &quot;Sources and rights
          information&quot;. At the time of writing, the rights review for these resources is recorded as unreviewed:
          licences and permissions have not yet been confirmed, and no clearance is claimed. This disclosure will be
          updated as reviews are completed.
        </p>
        <p>
          If you are a rights holder with a concern about any content, please use the support email shown on the
          Privacy Policy.
        </p>
      </LegalSection>

      <LegalSection title="Not religious or legal advice">
        <p>Nothing here is a fatwa, religious ruling or legal advice. The service is a reading aid.</p>
      </LegalSection>
    </LegalPage>
  );
}

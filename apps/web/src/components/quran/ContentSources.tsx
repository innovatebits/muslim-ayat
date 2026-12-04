import { getContentSources } from "@qiraathub/quran-data/reader";
import { RightsReviewDetails } from "./RightsReviewDetails";

export function ContentSources() {
  const sources = getContentSources();

  return (
    <details className="rounded-2xl border border-[var(--line)] bg-white/70 p-5 text-sm">
      <summary className="cursor-pointer font-semibold text-[var(--green)]">
        Sources and rights information
      </summary>
      <ul className="mt-4 space-y-5 text-[var(--muted)]">
        {sources.map((item) => (
          <li key={item.id}>
            <p>
              <span className="font-medium text-[var(--ink)]">{item.name}</span> — {item.source};{" "}
              {item.edition}.
            </p>
            {item.attributionNote ? (
              <p className="mt-1">Source attribution note: {item.attributionNote}</p>
            ) : null}
            {item.license ? <p className="mt-1">Licence: {item.license}.</p> : null}
            <RightsReviewDetails label={item.name} rightsReview={item.rightsReview} />
            <a
              className="mt-2 inline-block font-medium text-[var(--green)] underline underline-offset-2"
              href={item.url}
              rel="noreferrer"
              target="_blank"
            >
              View source record
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
        This disclosure is not a legal determination. Unknown permissions are not a grant of
        redistribution permission.
      </p>
    </details>
  );
}
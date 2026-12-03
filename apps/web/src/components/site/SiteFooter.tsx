import Link from "next/link";
import { footerNav, siteConfig, visibleLinks, type NavLink } from "../../lib/site-config";

export function SiteFooter({
  links = visibleLinks(footerNav),
  year = new Date().getFullYear(),
}: Readonly<{ links?: readonly NavLink[]; year?: number }>) {
  return (
    <footer className="mt-8 border-t border-[var(--line)] text-xs text-[var(--muted)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.name} · Built with care. Rooted in reliable sources.
        </p>
        {links.length > 0 ? (
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link className="hover:text-[var(--green)] hover:underline" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </footer>
  );
}

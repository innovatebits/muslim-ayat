import Link from "next/link";
import { primaryNav, siteConfig, visibleLinks, type NavLink } from "../../lib/site-config";

export function SiteHeader({ links = visibleLinks(primaryNav) }: Readonly<{ links?: readonly NavLink[] }>) {
  return (
    <header className="border-b border-[var(--line)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8">
        <Link aria-label={`${siteConfig.name} home`} className="flex items-center gap-3" href="/">
          <span className="grid size-9 place-items-center rounded-2xl bg-[var(--green)] text-[#f7f6ef]">
            <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
              <path d="M4 6.5c2.8-.9 5.5-.5 8 1.1v11c-2.5-1.6-5.2-2-8-1.1v-11Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M20 6.5c-2.8-.9-5.5-.5-8 1.1v11c2.5-1.6 5.2-2 8-1.1v-11Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 7.6v11" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[var(--green)]">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {links.map((link) => (
            <Link className="text-[var(--muted)] transition hover:text-[var(--green)]" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

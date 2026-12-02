import { navLinks, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl text-navy">{site.shortName}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-bronze">
              Leadership Advisory
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate">
              {site.principal} · {site.title}. Advising executives, teams, and
              organizations through {site.firm}.
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-navy/75 transition-colors hover:text-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm text-navy/75">
              <li>{site.location}</li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                  className="transition-colors hover:text-navy"
                >
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-navy/10 pt-6 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. All rights reserved.
          </p>
          <p>Built for confidential, enterprise-grade engagement.</p>
        </div>
      </div>
    </footer>
  );
}

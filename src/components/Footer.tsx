import { site, services } from "@/lib/site";
import { ToothIcon, PhoneIcon, MailIcon, PinIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-900 text-brand-100">
      <div className="mesh absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600">
                <ToothIcon className="h-5 w-5" />
              </span>
              <span className="font-heading text-lg font-semibold">
                {site.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline} in Nerul, Navi Mumbai. Gentle, modern,
              family-friendly dental care you can trust.
            </p>
          </div>

          <nav aria-label="Services">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <PinIcon className="h-5 w-5 shrink-0 text-brand-400" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-2.5">
                <PhoneIcon className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-2.5">
                <MailIcon className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={site.emailHref} className="hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-brand-300">
            Designed for healthier smiles in Navi Mumbai.
          </p>
        </div>
      </div>
    </footer>
  );
}

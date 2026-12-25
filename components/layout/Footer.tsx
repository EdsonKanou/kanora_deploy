import Link from "next/link";
import { NAV_LINKS, SERVICES, SITE, SOCIALS } from "@/data/content";

const linkClass = "inline-block py-1.5 text-white/80 underline-offset-4 hover:text-white hover:underline";

export default function Footer() {
  const socials = SOCIALS.filter((s) => s.href);

  return (
    <footer className="overflow-hidden bg-night text-white">
      <div className="wrap grid gap-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <p className="max-w-[20rem] text-lg text-white/80">
          Studio digital et IA. Branding, sites web et automatisation, entre Paris et Yaoundé.
        </p>

        <div>
          <h2 className="mb-3 text-lg">Services</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id}><Link href={s.href} className={linkClass}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg">Studio</h2>
          <ul>
            {NAV_LINKS.slice(2).map((l) => (
              <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg">Contact</h2>
          <ul>
            <li><a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a></li>
            <li><a href={`https://wa.me/${SITE.whatsapp}`} className={linkClass}>WhatsApp {SITE.whatsappLabel}</a></li>
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} className={linkClass}>{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-14 flex flex-wrap justify-between gap-2 text-sm text-white/70">
        <p>© {new Date().getFullYear()} KANORA Studio. Tous droits réservés.</p>
        <p>{SITE.places}</p>
      </div>

      <p aria-hidden className="mt-6 -mb-[0.22em] text-center font-display text-[13.5vw] leading-none font-extrabold tracking-[-0.05em] text-brand select-none">
        KANORA
      </p>
    </footer>
  );
}

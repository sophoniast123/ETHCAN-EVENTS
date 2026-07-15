import { Facebook, Instagram, Youtube } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "@/lib/data";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/ethcanevents", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/ethcanevents", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@ethcanevents", icon: Youtube },
];

export default function Footer() {
  return (
    <footer className="border-t border-line/10 bg-ink" role="contentinfo">
      <div className="flag-rule" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-bright">
              ETHCAN <span className="text-gold-sheen animate-sheen">Events</span>
            </p>
            <p className="mt-2 font-ethiopic text-sm text-gold/80">
              ባህልን ማክበር፣ ትዝታ መፍጠር
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-body">
              Premium Ethiopian-Canadian event production — Toronto, and
              wherever the diaspora gathers.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-body transition hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
              Say hello
            </p>
            <p className="mt-4 text-sm text-body">{CONTACT_INFO.address}</p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="mt-2 block text-sm text-body transition hover:text-gold"
            >
              {CONTACT_INFO.email}
            </a>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ETHCAN Events on ${label}`}
                  className="rounded-full border border-line/20 p-2.5 text-body transition hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line/10 pt-6 text-xs text-body/70 sm:flex-row">
          <p>© {new Date().getFullYear()} ETHCAN Events Inc. All rights reserved.</p>
          <p>
            Made with <span className="text-gold">buna</span> in Toronto ·{" "}
            <span className="font-ethiopic">ኢትዮጵያ</span> ♥{" "}
            <span aria-hidden>🇨🇦</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

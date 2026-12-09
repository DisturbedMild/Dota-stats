import Link from "next/link";

import { NAV_ITEMS } from "@/components/layout/navigation";

const Footer = () => (
  <footer className="mt-16 border-t border-line/60 bg-surface/40">
    <div className="container flex flex-col gap-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-display font-semibold text-fg">
          Dota<span className="text-brand">Stats</span>
        </p>
        <p className="mt-1 text-xs text-subtle">
          Data from{" "}
          <a href="https://www.opendota.com" className="link" target="_blank" rel="noopener noreferrer">
            OpenDota
          </a>{" "}
          and Steam. Dota 2 is a trademark of Valve Corporation. © {new Date().getFullYear()} Vladyslav Dmytrenko.
        </p>
      </div>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.filter((n) => !n.soon).map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="transition-colors hover:text-fg">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);

export default Footer;

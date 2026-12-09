"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/common/utils/cn";
import { isActivePath, NAV_ITEMS } from "@/components/layout/navigation";
import { useSearch } from "@/components/layout/search/SearchContext";
import { CloseIcon, MenuIcon, SearchIcon } from "@/components/ui/icons";

const Logo = () => (
  <Link href="/" className="group flex items-center gap-2" aria-label="Dota Stats home">
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-sm font-black text-white shadow-glow transition-transform group-hover:rotate-6">
      DS
    </span>
    <span className="font-display text-lg font-bold tracking-tight">
      Dota<span className="text-brand">Stats</span>
    </span>
  </Link>
);

const noopSubscribe = () => () => {};

const SoonBadge = () => (
  <span className="rounded bg-elevated px-1 py-px text-[9px] font-semibold uppercase tracking-wider text-subtle">
    Soon
  </span>
);

const Header = () => {
  const pathname = usePathname();
  const { open } = useSearch();
  // Track which path the menu was opened on so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const setMenuOpen = (open: boolean) => setMenuPath(open ? pathname : null);
  const isMac = useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-base/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map(({ href, label, soon }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active ? "text-fg" : "text-muted hover:bg-hover/60 hover:text-fg",
                    )}
                  >
                    {label}
                    {soon && <SoonBadge />}
                    {active && (
                      <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface/70 px-3 text-sm text-subtle transition-colors hover:border-brand/50 hover:text-fg sm:w-64"
            aria-label="Search"
          >
            <SearchIcon />
            <span className="hidden sm:inline">Search…</span>
            <kbd className="chip ml-auto hidden sm:inline-flex">{isMac ? "⌘" : "Ctrl"} K</kbd>
          </button>

          <button
            type="button"
            className="btn-ghost h-9 w-9 p-0 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="animate-slide-down border-t border-line/60 bg-base/95 md:hidden"
        >
          <ul className="container flex flex-col py-2">
            {NAV_ITEMS.map(({ href, label, description, soon }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex flex-col rounded-lg border-l-2 px-3 py-2.5 transition-colors",
                      active
                        ? "border-brand bg-hover/60 text-fg"
                        : "border-transparent text-muted hover:bg-hover/40 hover:text-fg",
                    )}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      {label} {soon && <SoonBadge />}
                    </span>
                    <span className="text-xs text-subtle">{description}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

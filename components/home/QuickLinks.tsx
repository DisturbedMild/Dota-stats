"use client";

import Link from "next/link";

import { NAV_ITEMS } from "@/components/layout/navigation";
import { useSearch } from "@/components/layout/search/SearchContext";
import { ChevronRightIcon, SearchIcon } from "@/components/ui/icons";

const QuickLinks = () => {
  const { open } = useSearch();

  return (
    <section className="relative overflow-hidden rounded-2xl border border-line/70 bg-gradient-to-br from-brand/20 via-surface to-base p-6 sm:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
      <div className="relative max-w-2xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          Dota 2 analytics
        </p>
        <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
          Heroes, items, pro teams and matches in one place
        </h1>
        <button
          type="button"
          onClick={open}
          className="mt-6 flex w-full max-w-lg items-center gap-3 rounded-xl border border-line bg-base/70 px-4 py-3 text-left text-muted shadow-card transition-colors hover:border-brand/60 hover:text-fg"
        >
          <SearchIcon size={18} />
          <span className="flex-1">Search a hero, item, team or match ID</span>
          <kbd className="chip hidden sm:inline-flex">/</kbd>
        </button>
      </div>
      <ul className="relative mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {NAV_ITEMS.filter((n) => !n.soon).map(({ href, label, description }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex h-full flex-col rounded-xl border border-line/70 bg-surface/70 p-4 transition-colors hover:border-brand/50 hover:bg-hover/50"
            >
              <span className="flex items-center justify-between font-display text-lg font-semibold">
                {label}
                <ChevronRightIcon className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
              </span>
              <span className="mt-1 text-xs text-muted">{description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default QuickLinks;

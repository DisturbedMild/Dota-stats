"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useHeroes } from "@/common/api";
import { Hero } from "@/common/types/hero/hero";
import { cn } from "@/common/utils/cn";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { SearchIcon } from "@/components/ui/icons";
import { SkeletonGrid } from "@/components/ui/loaders/Skeleton";
import HeroImage from "@/components/ui/media/HeroImage";
import PageHeader from "@/components/ui/PageHeader";

const ATTRIBUTES = [
  { key: "all", label: "All" },
  { key: "str", label: "Strength", dot: "bg-attr-str" },
  { key: "agi", label: "Agility", dot: "bg-attr-agi" },
  { key: "int", label: "Intelligence", dot: "bg-attr-int" },
  { key: "uni", label: "Universal", dot: "bg-attr-all" },
] as const;

type AttrFilter = (typeof ATTRIBUTES)[number]["key"];

const attrDot: Record<string, string> = {
  str: "bg-attr-str",
  agi: "bg-attr-agi",
  int: "bg-attr-int",
  all: "bg-attr-all",
};

const GRID = "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8";

const HeroesPage = () => {
  const { isPending, error, data, refetch } = useHeroes();
  const [query, setQuery] = useState("");
  const [attr, setAttr] = useState<AttrFilter>("all");

  const heroes = useMemo(() => {
    if (!Array.isArray(data)) return [];
    const q = query.trim().toLowerCase();
    return (data as Hero[])
      .filter((hero) => {
        if (attr === "uni" ? hero.primary_attr !== "all" : attr !== "all" && hero.primary_attr !== attr) {
          return false;
        }
        return !q || hero.localized_name.toLowerCase().includes(q);
      })
      .sort((a, b) => a.localized_name.localeCompare(b.localized_name));
  }, [data, query, attr]);

  return (
    <section>
      <PageHeader
        title="Heroes"
        description={Array.isArray(data) ? `${data.length} heroes. Pick one for stats, builds and matchups.` : "Pick a hero for stats, builds and matchups."}
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block sm:w-72">
          <span className="sr-only">Filter heroes</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter heroes…"
            className="input pl-9"
          />
        </label>
        <div role="group" aria-label="Primary attribute" className="flex flex-wrap gap-1.5">
          {ATTRIBUTES.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={attr === option.key}
              onClick={() => setAttr(option.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                attr === option.key
                  ? "border-brand/60 bg-brand/15 text-fg"
                  : "border-line text-muted hover:border-line hover:bg-hover hover:text-fg",
              )}
            >
              {"dot" in option && <span className={cn("h-2 w-2 rounded-full", option.dot)} />}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {isPending ? (
        <SkeletonGrid count={32} className={GRID} />
      ) : error ? (
        <ErrorState onRetry={() => refetch()} />
      ) : heroes.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted">No heroes match your filters.</p>
      ) : (
        <ul className={GRID}>
          {heroes.map((hero) => (
            <li key={hero.id}>
              <Link
                href={`/heroes/${hero.id}`}
                className="group relative block overflow-hidden rounded-lg border border-line/60 bg-elevated transition duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-glow"
              >
                <HeroImage
                  name={hero.name}
                  localizedName={hero.localized_name}
                  className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-2 pb-1.5 pt-6 text-xs font-semibold text-white">
                  <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", attrDot[hero.primary_attr])} />
                  <span className="truncate">{hero.localized_name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default HeroesPage;

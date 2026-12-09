"use client";

import { useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { APIContext } from "@/common/context/api-context";
import { Team } from "@/types/teams/teams";
import { cn } from "@/common/utils/cn";
import { fetchData } from "@/common/utils/fetchData";
import { passthroughLoader, steamLoader } from "@/common/utils/images";
import { NAV_ITEMS } from "@/components/layout/navigation";
import { ChevronRightIcon, HashIcon, SearchIcon } from "@/components/ui/icons";
import HeroImage from "@/components/ui/media/HeroImage";

type Result = {
  id: string;
  group: "Matches" | "Heroes" | "Items" | "Teams" | "Pages";
  label: string;
  hint?: string;
  href: string;
  icon: React.ReactNode;
};

const LIMIT = 6;

const normalize = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

/** Rank: exact > prefix > word prefix > substring. Returns -1 when no match. */
const score = (text: string, query: string) => {
  const t = normalize(text);
  if (!query) return 0;
  if (t === query) return 4;
  if (t.startsWith(query)) return 3;
  if (text.toLowerCase().split(/[\s-]+/).some((w) => normalize(w).startsWith(query))) return 2;
  return t.includes(query) ? 1 : -1;
};

const rank = <T,>(list: T[], getText: (item: T) => string, query: string) =>
  list
    .map((item) => ({ item, s: score(getText(item), query) }))
    .filter(({ s }) => s >= 0)
    .sort((a, b) => b.s - a.s || getText(a.item).localeCompare(getText(b.item)))
    .slice(0, LIMIT)
    .map(({ item }) => item);

const CommandPalette = ({ onClose }: { onClose: () => void }) => {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { heroes, items } = useContext(APIContext);

  // Shares the cache with the Teams page (same query key).
  const { data: teams } = useQuery<Team[]>({
    queryKey: ["teams"],
    queryFn: () => fetchData("https://api.opendota.com/api/teams"),
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    inputRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const results = useMemo<Result[]>(() => {
    const raw = query.trim();
    const q = normalize(raw);
    const out: Result[] = [];

    if (/^\d{6,}$/.test(raw)) {
      out.push({
        id: `match-${raw}`,
        group: "Matches",
        label: `Open match ${raw}`,
        href: `/matches/${raw}`,
        icon: <HashIcon className="text-brand" />,
      });
    }

    if (!q) {
      NAV_ITEMS.filter((n) => !n.soon).forEach((n) =>
        out.push({
          id: `page-${n.href}`,
          group: "Pages",
          label: n.label,
          hint: n.description,
          href: n.href,
          icon: <ChevronRightIcon className="text-subtle" />,
        }),
      );
      return out;
    }

    if (Array.isArray(heroes)) {
      rank(heroes, (h) => h.localized_name, q).forEach((h) =>
        out.push({
          id: `hero-${h.id}`,
          group: "Heroes",
          label: h.localized_name,
          hint: h.roles?.slice(0, 3).join(" · "),
          href: `/heroes/${h.id}`,
          icon: <HeroImage name={h.name} localizedName={h.localized_name} width={48} height={27} className="rounded" />,
        }),
      );
    }

    if (items) {
      const list = Object.entries(items)
        .filter(([, item]) => item?.dname && item.qual)
        .map(([key, item]) => ({ key, item }));
      rank(list, ({ item }) => item.dname, q).forEach(({ key, item }) =>
        out.push({
          id: `item-${key}`,
          group: "Items",
          label: item.dname,
          hint: item.cost ? `${item.cost} gold` : undefined,
          href: `/items?item=${encodeURIComponent(key)}`,
          icon: <Image src={item.img} alt="" loader={steamLoader} width={36} height={27} className="rounded" />,
        }),
      );
    }

    if (Array.isArray(teams)) {
      rank(
        teams.filter((t) => t.name || t.tag),
        (t) => `${t.name ?? ""} ${t.tag ?? ""}`,
        q,
      ).forEach((t) =>
        out.push({
          id: `team-${t.team_id}`,
          group: "Teams",
          label: t.name || t.tag,
          hint: t.tag && t.name ? t.tag : undefined,
          href: `/teams/${t.team_id}`,
          icon: t.logo_url ? (
            <Image src={t.logo_url} alt="" loader={passthroughLoader} width={27} height={27} className="h-[27px] w-[27px] object-contain" unoptimized />
          ) : (
            <span className="h-[27px] w-[27px] rounded bg-elevated" />
          ),
        }),
      );
    }

    return out;
  }, [query, heroes, items, teams]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (result?: Result) => {
    if (!result) return;
    onClose();
    router.push(result.href);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };

  let lastGroup: string | null = null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm animate-fade"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="card w-full max-w-xl animate-slide-down overflow-hidden bg-surface"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line/70 px-4">
          <SearchIcon size={18} className="shrink-0 text-subtle" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search heroes, items, teams or paste a match ID…"
            className="h-14 w-full bg-transparent text-base text-fg placeholder:text-subtle focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="chip shrink-0">Esc</kbd>
        </div>

        <ul ref={listRef} id={listId} role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-10 text-center text-sm text-muted">
              No results for “{query}”.
            </li>
          )}
          {results.map((result, index) => {
            const showGroup = result.group !== lastGroup;
            lastGroup = result.group;
            return (
              <li key={result.id} role="presentation">
                {showGroup && (
                  <p className="px-3 pb-1 pt-3 text-xxs font-semibold uppercase tracking-wider text-subtle first:pt-1">
                    {result.group}
                  </p>
                )}
                <button
                  type="button"
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={index === active}
                  data-index={index}
                  onMouseMove={() => setActive(index)}
                  onClick={() => go(result)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                    index === active ? "bg-hover text-fg" : "text-muted",
                  )}
                >
                  <span className="flex w-12 shrink-0 justify-center">{result.icon}</span>
                  <span className="min-w-0 flex-1 truncate font-medium text-fg">{result.label}</span>
                  {result.hint && (
                    <span className="hidden truncate text-xs text-subtle sm:block">{result.hint}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-line/70 px-4 py-2 text-xxs text-subtle">
          <span><kbd className="chip">↑</kbd> <kbd className="chip">↓</kbd> navigate</span>
          <span><kbd className="chip">Enter</kbd> open</span>
          <span className="ml-auto hidden sm:inline"><kbd className="chip">/</kbd> or <kbd className="chip">Ctrl K</kbd> anywhere</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;

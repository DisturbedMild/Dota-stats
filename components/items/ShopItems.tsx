"use client";

import { useContext, useMemo, useState } from "react";

import { APIContext } from "@/common/context/api-context";
import { Item } from "@/common/types";
import ShopItemsList from "@/components/items/ShopItemsList";
import { SearchIcon } from "@/components/ui/icons";
import { SkeletonGrid } from "@/components/ui/loaders/Skeleton";

/** Shop categories in display order with their in-game rarity colour. */
const CATEGORIES = [
  { qual: "component", label: "Basics", color: "#c8ccd4" },
  { qual: "common", label: "Common", color: "#2bab01" },
  { qual: "consumable", label: "Consumables", color: "#1d80e7" },
  { qual: "secret_shop", label: "Secret shop", color: "#ffffff" },
  { qual: "rare", label: "Rare", color: "#1a87f9" },
  { qual: "epic", label: "Epic", color: "#b812f9" },
  { qual: "artifact", label: "Artifacts", color: "#e29b01" },
] as const;

const ShopItems = () => {
  const { items } = useContext(APIContext);
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    if (!items) return null;
    const q = query.trim().toLowerCase();
    const byQual = new Map<string, Item[]>();
    Object.values(items).forEach((item) => {
      if (!item?.dname || !item.qual) return;
      if (q && !item.dname.toLowerCase().includes(q)) return;
      const list = byQual.get(item.qual) ?? [];
      list.push(item);
      byQual.set(item.qual, list);
    });
    byQual.forEach((list) => list.sort((a, b) => a.cost - b.cost));
    return byQual;
  }, [items, query]);

  return (
    <div className="min-w-0 flex-1 space-y-4">
      <label className="relative block">
        <span className="sr-only">Filter items</span>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter items by name…"
          className="input pl-9"
        />
      </label>

      {!grouped ? (
        <SkeletonGrid
          count={48}
          className="card grid grid-cols-[repeat(auto-fill,minmax(48px,1fr))] gap-2 p-4"
          tileClassName="aspect-[4/3]"
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {CATEGORIES.map(({ qual, label, color }) => {
            const list = grouped.get(qual);
            if (!list?.length) return null;
            return <ShopItemsList key={qual} items={list} type={label} color={color} />;
          })}
        </div>
      )}
      {grouped && grouped.size === 0 && (
        <p className="py-10 text-center text-sm text-muted">No items match “{query}”.</p>
      )}
    </div>
  );
};

export default ShopItems;

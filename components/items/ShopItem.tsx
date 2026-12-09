"use client";

import { useContext } from "react";
import Image from "next/image";

import { ItemsContext } from "@/common/context/items-context";
import { Item } from "@/common/types";
import { cn } from "@/common/utils/cn";
import { steamLoader } from "@/common/utils/images";

interface ShopItemProps {
  item: Item;
  color: string;
}

const ShopItem = ({ item, color }: ShopItemProps) => {
  const { currentActiveItem, setCurrentItem } = useContext(ItemsContext);
  const active = currentActiveItem?.id === item.id;

  return (
    <button
      type="button"
      title={`${item.dname} · ${item.cost}`}
      aria-pressed={active}
      onClick={() => setCurrentItem(item.id)}
      style={{ borderColor: active ? undefined : `${color}55` }}
      className={cn(
        "relative aspect-[88/64] overflow-hidden rounded border bg-base transition hover:scale-110 hover:shadow-glow",
        active && "border-brand shadow-glow",
      )}
    >
      <Image
        src={item.img}
        alt={item.dname}
        fill
        sizes="64px"
        loader={steamLoader}
        className="object-cover"
      />
    </button>
  );
};

export default ShopItem;

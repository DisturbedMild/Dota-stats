"use client";

import { Item } from "@/common/types";

import ShopItem from "./ShopItem";

interface ItemsListProps {
  items: Item[] | null;
  type: string;
  color: string;
}

const ShopItemsList = ({ items, type, color }: ItemsListProps) => (
  <section className="card overflow-hidden">
    <h2 className="card-header">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {type}
      <span className="ml-auto text-xxs font-normal text-subtle">{items?.length}</span>
    </h2>
    <div className="grid grid-cols-[repeat(auto-fill,minmax(48px,1fr))] gap-1.5 p-3">
      {items?.map((item) => <ShopItem key={item.id} item={item} color={color} />)}
    </div>
  </section>
);

export default ShopItemsList;

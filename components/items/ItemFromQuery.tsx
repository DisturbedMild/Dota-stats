"use client";

import { useContext, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { APIContext } from "@/common/context/api-context";
import { ItemsContext } from "@/common/context/items-context";

/** Selects the item named in `?item=<key>` (used by global search links). */
const ItemFromQuery = () => {
  const params = useSearchParams();
  const { items } = useContext(APIContext);
  const { setCurrentItem } = useContext(ItemsContext);
  const key = params.get("item");

  useEffect(() => {
    if (!key || !items) return;
    const item = items[key];
    if (item) setCurrentItem(item.id);
    // setCurrentItem is recreated on each render; only react to key/items.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, items]);

  return null;
};

export default ItemFromQuery;

import { useContext } from "react";

import { APIContext } from "@/common/context/api-context";
import GameItem from "@/components/items/item/GameItem";
import { HeroItemsPopularity } from "@/types/index";

type HeroItemsListProps = {
  itemsList: Record<string, HeroItemsPopularity>;
};

const HeroItemsList = ({ itemsList }: HeroItemsListProps) => {
  const { items } = useContext(APIContext);
  const currentItems = [];

  if (!items) {
    console.error("Items context is undefined or null");
    return <p className="text-sm text-muted">Items are unavailable right now.</p>;
  }

  for (const itemKey in itemsList) {
    const itemId = Number(itemKey);
    if (!isNaN(itemId)) {
      for (const pieceKey in items) {
        const piece = items[pieceKey];
        if (piece.id === Number(itemKey)) currentItems.push(piece);
      }
    }
  }

  return (
    <div className="flex flex-wrap items-start gap-1.5">
      {currentItems.map((item) => (
        <GameItem key={item.id} item={item} withPopup={true} />
      ))}
    </div>
  );
};

export default HeroItemsList;

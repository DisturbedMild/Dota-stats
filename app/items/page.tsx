"use client";

import { Suspense } from "react";

import { ItemsContextProvide } from "@/common/context/items-context";
import ChosenShopItem from "@/components/items/chosenShopItem";
import ItemFromQuery from "@/components/items/ItemFromQuery";
import ShopItems from "@/components/items/ShopItems";
import PageHeader from "@/components/ui/PageHeader";

const ItemsPage = () => {
  return (
    <section>
      <PageHeader
        title="Items"
        description="Every shop item with stats, abilities and recipes. Includes older and removed items."
      />
      <ItemsContextProvide>
        <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-start">
          <Suspense fallback={null}>
            <ItemFromQuery />
          </Suspense>
          <ShopItems />
          <aside className="lg:sticky lg:top-20 lg:w-80 lg:shrink-0 xl:w-96">
            <ChosenShopItem />
          </aside>
        </div>
      </ItemsContextProvide>
    </section>
  );
};

export default ItemsPage;

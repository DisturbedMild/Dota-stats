"use client";

import Image from "next/image";

import { itemImageUrl, steamLoader } from "@/common/utils/images";

interface ChoseShopItemComponentsProps {
  img: string;
  dname: string;
  components: string[] | null;
}

const ChoseShopItemComponents = ({ img, dname, components }: ChoseShopItemComponentsProps) => (
  <div className="border-t border-line/70 p-4">
    <p className="mb-3 text-xxs font-semibold uppercase tracking-wider text-subtle">Build</p>
    <div className="flex flex-col items-center gap-3">
      <Image
        src={img}
        alt={dname}
        loader={steamLoader}
        width={66}
        height={48}
        className="rounded border border-gold/50"
      />
      <div className="h-3 w-px bg-line" />
      <div className="flex flex-wrap justify-center gap-2">
        {components?.map((item, i) => (
          <Image
            key={`${item}-${i}`}
            src={itemImageUrl(item)}
            alt={item.replaceAll("_", " ")}
            title={item.replaceAll("_", " ")}
            loader={steamLoader}
            width={52}
            height={38}
            className="rounded border border-line"
          />
        ))}
      </div>
    </div>
  </div>
);

export default ChoseShopItemComponents;

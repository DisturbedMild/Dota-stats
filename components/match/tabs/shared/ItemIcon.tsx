import Image from "next/image";

import { itemImageUrl, steamLoader } from "@/common/utils/images";

import { formatGameTime } from "./format";
import { itemByKey } from "./names";

interface ItemIconProps {
  itemKey: string;
  time?: number;
  charges?: number;
}

/** Item icon with its purchase time underneath. */
const ItemIcon = ({ itemKey, time, charges }: ItemIconProps) => {
  const item = itemByKey(itemKey);
  const name = item?.dname ?? itemKey;
  return (
    <figure
      className="flex w-11 shrink-0 flex-col items-center"
      title={`${name}${time !== undefined ? ` at ${formatGameTime(time)}` : ""}`}
    >
      <div className="relative">
        {item ? (
          <Image src={itemImageUrl(itemKey)} alt={name} loader={steamLoader} width={44} height={32} className="rounded" />
        ) : (
          <div className="flex h-8 w-11 items-center justify-center overflow-hidden rounded bg-elevated text-center text-xxs leading-tight text-muted">
            {name}
          </div>
        )}
        {charges && charges > 1 ? (
          <span className="absolute bottom-0 right-0.5 text-xxs text-fg drop-shadow">{charges}</span>
        ) : null}
      </div>
      {time !== undefined ? <figcaption className="text-xxs tabular-nums text-subtle">{formatGameTime(time)}</figcaption> : null}
    </figure>
  );
};

export default ItemIcon;

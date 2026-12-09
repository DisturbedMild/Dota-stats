import Image, { ImageLoaderProps } from "next/image";

import { formatGameTime } from "./format";
import { itemByKey } from "./names";

const steamCdnLoader = ({ src, width }: ImageLoaderProps) =>
  `https://cdn.cloudflare.steamstatic.com${src}${src.includes("?") ? "&" : "?"}w=${width}`;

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
    <figure className="flex flex-col items-center w-11 shrink-0" title={`${name}${time !== undefined ? ` at ${formatGameTime(time)}` : ""}`}>
      <div className="relative">
        {item?.img ? (
          <Image src={item.img} alt={name} loader={steamCdnLoader} width={44} height={32} className="rounded-sm" />
        ) : (
          <div className="flex items-center justify-center w-11 h-8 rounded-sm bg-white/10 text-xxs text-neutral-300 text-center leading-tight overflow-hidden">
            {name}
          </div>
        )}
        {charges && charges > 1 ? (
          <span className="absolute bottom-0 right-0.5 text-xxs text-white drop-shadow">{charges}</span>
        ) : null}
      </div>
      {time !== undefined ? (
        <figcaption className="text-xxs text-neutral-400 tabular-nums">{formatGameTime(time)}</figcaption>
      ) : null}
    </figure>
  );
};

export default ItemIcon;

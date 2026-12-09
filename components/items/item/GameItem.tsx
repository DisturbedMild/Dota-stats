import type { ImageLoaderProps } from "next/image";
import Image from "next/image";

import { Item } from "@/common/types";
import HoverPopover from "@/components/ui/popover/HoverPopover";

import GameItemPopup from "./GameItemPopup";

interface ItemProps {
  item: Item
  className?: string
  imageClassName?: string
  onClick?: () => void
  width?: number
  height?: number
  withPopup: boolean
}

const imageLoader = ({ src, width }: ImageLoaderProps) => {
  return `https://cdn.cloudflare.steamstatic.com${src}?w=${width}`;
};


const GameItem = ({ item, className = "", imageClassName = "", onClick, width = 40, height = 20, withPopup = false }: ItemProps) => {

  const image = (
    <Image
      src={item.img}
      alt={item.dname}
      width={width}
      height={height}
      loader={imageLoader}
      className={imageClassName || undefined}
    />
  );

  if (!withPopup) {
    return (
      <div className={"relative cursor-pointer " + className} onClick={onClick}>
        {image}
      </div>
    );
  }

  return (
    <HoverPopover
      className={"relative cursor-pointer " + className}
      popupClassName="w-72"
      content={<GameItemPopup item={item} />}
    >
      <div onClick={onClick}>{image}</div>
    </HoverPopover>
  );
};

export default GameItem;

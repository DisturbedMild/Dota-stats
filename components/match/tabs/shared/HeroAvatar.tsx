import Image, { ImageLoaderProps } from "next/image";

import { Hero } from "@/types/index";

const steamCdnLoader = ({ src, width }: ImageLoaderProps) =>
  `https://cdn.cloudflare.steamstatic.com${src}${src.includes("?") ? "&" : "?"}w=${width}`;

interface HeroAvatarProps {
  hero?: Hero;
  /** Rendered width in px; height keeps the portrait's 16:9 ratio. */
  width?: number;
  className?: string;
  muted?: boolean;
}

const HeroAvatar = ({ hero, width = 48, className = "", muted = false }: HeroAvatarProps) => {
  const height = Math.round((width * 9) / 16);
  if (!hero?.img) {
    return <div className={`bg-white/10 rounded-sm shrink-0 ${className}`} style={{ width, height }} />;
  }
  return (
    <Image
      src={hero.img}
      alt={hero.localized_name}
      title={hero.localized_name}
      loader={steamCdnLoader}
      width={width}
      height={height}
      className={`rounded-sm shrink-0 ${muted ? "grayscale opacity-60" : ""} ${className}`}
    />
  );
};

export default HeroAvatar;

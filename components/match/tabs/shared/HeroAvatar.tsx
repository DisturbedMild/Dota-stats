import { cn } from "@/common/utils/cn";
import HeroImage from "@/components/ui/media/HeroImage";
import { Hero } from "@/types/index";

interface HeroAvatarProps {
  hero?: Hero;
  /** Rendered width in px; height keeps the portrait's 16:9 ratio. */
  width?: number;
  className?: string;
  muted?: boolean;
}

const HeroAvatar = ({ hero, width = 48, className, muted = false }: HeroAvatarProps) => (
  <HeroImage
    heroId={hero?.id}
    name={hero?.name}
    localizedName={hero?.localized_name}
    width={width}
    height={Math.round((width * 9) / 16)}
    className={cn("rounded", muted && "grayscale opacity-50", className)}
  />
);

export default HeroAvatar;

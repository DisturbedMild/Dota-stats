"use client";

import { useContext, useState } from "react";
import Image from "next/image";

import { APIContext } from "@/common/context/api-context";
import { cn } from "@/common/utils/cn";
import { heroIconUrl, heroImageUrl, steamLoader } from "@/common/utils/images";

type HeroImageProps = {
  /** OpenDota hero id */
  heroId?: number;
  /** Internal hero name, e.g. "npc_dota_hero_antimage" */
  name?: string;
  /** Display name, used for alt text and as a lookup fallback */
  localizedName?: string;
  variant?: "portrait" | "icon";
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
};

/**
 * Hero artwork from the Steam CDN. Resolves the internal hero name from the
 * shared heroes list when only an id or display name is known.
 */
const HeroImage = ({
  heroId,
  name,
  localizedName,
  variant = "portrait",
  width,
  height,
  className,
  priority,
}: HeroImageProps) => {
  const { heroes } = useContext(APIContext);
  const [failed, setFailed] = useState(false);

  const hero = Array.isArray(heroes)
    ? heroes.find(
        (h) =>
          (heroId !== undefined && h.id === heroId) ||
          (name && h.name === name) ||
          (localizedName && h.localized_name === localizedName),
      )
    : undefined;

  const internalName = name ?? hero?.name;
  const label = localizedName ?? hero?.localized_name ?? "Hero";
  const w = width ?? (variant === "icon" ? 32 : 256);
  const h = height ?? (variant === "icon" ? 32 : 144);

  if (!internalName || failed) {
    return (
      <span
        role="img"
        aria-label={label}
        // Fluid images (w-full) keep their aspect ratio; fixed ones use w x h.
        style={
          className?.includes("w-full")
            ? { aspectRatio: `${w} / ${h}` }
            : { width: w, height: h }
        }
        className={cn(
          "inline-flex max-w-full shrink-0 items-center justify-center rounded bg-elevated text-xxs font-semibold uppercase text-subtle",
          !internalName && !failed && "skeleton",
          className,
        )}
      >
        {failed ? label.slice(0, 2) : null}
      </span>
    );
  }

  return (
    <Image
      loader={steamLoader}
      src={variant === "icon" ? heroIconUrl(internalName) : heroImageUrl(internalName)}
      alt={label}
      width={w}
      height={h}
      priority={priority}
      onError={() => setFailed(true)}
      className={cn("shrink-0", className)}
    />
  );
};

export default HeroImage;

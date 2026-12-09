"use client";

import HeroImage from "@/components/ui/media/HeroImage";

interface HeroProfilePortraitProps {
  /** Internal hero name, e.g. npc_dota_hero_axe */
  hero: string;
  name: string | null;
}

const HeroProfilePortrait = ({ hero, name }: HeroProfilePortraitProps) => (
  <HeroImage
    name={hero}
    localizedName={name ?? undefined}
    priority
    className="aspect-[16/9] h-auto w-full rounded-xl border border-line/70 object-cover shadow-card"
  />
);

export default HeroProfilePortrait;

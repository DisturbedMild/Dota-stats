"use client";

import { useContext } from "react";
import Link from "next/link";

import { APIContext } from "@/common/context/api-context";
import { calculateWilsonScore } from "@/common/utils/calculateWilsonScore";
import { cn } from "@/common/utils/cn";
import HeroImage from "@/components/ui/media/HeroImage";

type HeroMatchupsItemProps = {
  id: number | undefined;
  games: number;
  wins: number;
};

const HeroMatchupsItem = ({ id, games, wins }: HeroMatchupsItemProps) => {
  const { heroes } = useContext(APIContext);
  if (!id) return null;

  const hero = Array.isArray(heroes) ? heroes.find((h) => h.id === id) : undefined;
  const winrate = games ? (wins * 100) / games : 0;

  return (
    <div className="table-row flex min-w-[640px] items-center px-4 py-2 text-sm">
      <Link href={`/heroes/${id}`} className="group flex w-6/12 items-center gap-3">
        <HeroImage heroId={id} width={52} height={29} className="rounded" />
        <span className="truncate font-medium transition-colors group-hover:text-brand-strong">
          {hero?.localized_name ?? `Hero ${id}`}
        </span>
      </Link>
      <div className="w-2/12 text-center tabular-nums text-muted">{games}</div>
      <div className={cn("w-2/12 text-center font-semibold tabular-nums", winrate >= 50 ? "text-win" : "text-loss")}>
        {winrate.toFixed(2)}
      </div>
      <div className="w-2/12 text-center tabular-nums">{calculateWilsonScore(wins, games)}</div>
    </div>
  );
};

export default HeroMatchupsItem;

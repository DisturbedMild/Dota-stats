import Link from "next/link";

import { ITeamMostPopularHero } from "@/common/types";
import { cn } from "@/common/utils/cn";
import HeroImage from "@/components/ui/media/HeroImage";

const TeamMostPopularHero = ({ hero_id, localized_name, wins, games_played }: ITeamMostPopularHero) => {
  const winrate = games_played ? (wins * 100) / games_played : 0;
  return (
    <Link
      href={`/heroes/${hero_id}`}
      className="table-row group grid grid-cols-[minmax(0,1fr)_4rem_4.5rem] items-center gap-3 px-4 py-2 text-sm"
    >
      <span className="flex min-w-0 items-center gap-3">
        <HeroImage heroId={hero_id} localizedName={localized_name} width={48} height={27} className="rounded" />
        <span className="truncate font-medium text-fg transition-colors group-hover:text-brand-strong">
          {localized_name}
        </span>
      </span>
      <span className="text-right tabular-nums text-muted">{games_played}</span>
      <span className={cn("text-right font-semibold tabular-nums", winrate >= 50 ? "text-win" : "text-loss")}>
        {winrate.toFixed(1)}%
      </span>
    </Link>
  );
};

export default TeamMostPopularHero;

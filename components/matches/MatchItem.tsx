import Link from "next/link";

import { cn } from "@/common/utils/cn";
import { convertTime } from "@/common/utils/convertTime";
import HeroImage from "@/components/ui/media/HeroImage";

import { MatchProps } from "./AsideMatches";

const TeamRow = ({
  side,
  heroIds,
  won,
}: {
  side: "Radiant" | "Dire";
  heroIds: number[];
  won: boolean;
}) => (
  <div className="flex items-center gap-2">
    <span
      className={cn(
        "w-14 shrink-0 text-xxs font-semibold uppercase tracking-wider",
        side === "Radiant" ? "text-radiant" : "text-dire",
      )}
    >
      {side}
      {won && <span className="ml-1 text-gold">★</span>}
    </span>
    <div className="grid flex-1 grid-cols-5 gap-1">
      {heroIds.map((id, index) => (
        <HeroImage
          // hero id can be 0 for unknown picks, so key by draft position
          key={`${side}-${index}`}
          heroId={id}
          width={64}
          height={36}
          className="h-auto w-full rounded"
        />
      ))}
    </div>
  </div>
);

const MatchItem = ({ match }: { match: MatchProps }) => {
  const { minutes, seconds } = convertTime(match.duration);
  const radiantWon = Boolean(match.radiant_win);

  return (
    <Link
      href={`/matches/${match.match_id}`}
      className="card group block space-y-2 p-3 transition-colors hover:border-brand/50 hover:bg-hover/40"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-muted transition-colors group-hover:text-fg">
          #{match.match_id}
        </span>
        <span className="chip">
          {minutes}:{seconds}
        </span>
      </div>
      <TeamRow side="Radiant" heroIds={match.radiant_team} won={radiantWon} />
      <TeamRow side="Dire" heroIds={match.dire_team} won={!radiantWon} />
    </Link>
  );
};

export default MatchItem;

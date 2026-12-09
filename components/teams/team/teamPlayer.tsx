import { ITeamPlayer } from "@/common/types";
import { cn } from "@/common/utils/cn";

const TeamPlayer = ({ name, wins, games_played }: ITeamPlayer) => {
  const winrate = games_played ? (wins * 100) / games_played : 0;
  return (
    <div className="table-row grid grid-cols-[minmax(0,1fr)_4rem_4.5rem] items-center gap-3 px-4 py-2.5 text-sm">
      <span className="truncate font-medium text-fg">{name || "Unknown"}</span>
      <span className="text-right tabular-nums text-muted">{games_played}</span>
      <span className={cn("text-right font-semibold tabular-nums", winrate >= 50 ? "text-win" : "text-loss")}>
        {winrate.toFixed(1)}%
      </span>
    </div>
  );
};

export default TeamPlayer;

import Image from "next/image";
import Link from "next/link";

import { ITeamMatch } from "@/common/types";
import { formatDaysAgo } from "@/common/utils/calucateTime";
import { cn } from "@/common/utils/cn";
import { convertTime } from "@/common/utils/convertTime";
import { passthroughLoader } from "@/common/utils/images";

const TeamMatch = ({
  match_id,
  league_name,
  radiant_win,
  radiant,
  opposing_team_logo,
  opposing_team_name,
  opposing_team_id,
  start_time,
  duration,
}: ITeamMatch) => {
  const { minutes, seconds } = convertTime(duration);
  const won = radiant === radiant_win;

  return (
    <div className="table-row grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-4 py-2.5 text-sm sm:grid-cols-[minmax(0,1fr)_5rem_5rem_minmax(0,12rem)]">
      <div className="min-w-0">
        <Link href={`/matches/${match_id}`} className="link font-mono text-xs">
          #{match_id}
        </Link>
        <p className="truncate text-xs text-subtle">
          {formatDaysAgo(start_time)} · {league_name || "Unknown league"}
        </p>
      </div>
      <div className="flex justify-end sm:justify-center">
        <span
          className={cn(
            "rounded px-2 py-0.5 text-xxs font-bold uppercase tracking-wider",
            won ? "bg-win/15 text-win" : "bg-loss/15 text-loss",
          )}
        >
          {won ? "Win" : "Loss"}
        </span>
      </div>
      <div className="text-xs text-muted sm:text-center">
        <span className="tabular-nums">
          {minutes}:{seconds}
        </span>
        <span className={cn("ml-2 sm:ml-0 sm:block", radiant ? "text-radiant" : "text-dire")}>
          {radiant ? "Radiant" : "Dire"}
        </span>
      </div>
      <Link
        href={`/teams/${opposing_team_id}`}
        className="group flex min-w-0 items-center justify-end gap-2 sm:justify-start"
      >
        {opposing_team_logo && (
          <Image
            src={opposing_team_logo}
            alt=""
            width={32}
            height={24}
            loader={passthroughLoader}
            unoptimized
            className="h-6 w-8 shrink-0 object-contain"
          />
        )}
        <span className="truncate text-xs text-muted transition-colors group-hover:text-fg">
          {opposing_team_name || "Unknown"}
        </span>
      </Link>
    </div>
  );
};

export default TeamMatch;

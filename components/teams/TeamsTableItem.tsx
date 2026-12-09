"use client";

import Image from "next/image";
import Link from "next/link";

import { formatDaysAgo } from "@/common/utils/calucateTime";
import { cn } from "@/common/utils/cn";
import { passthroughLoader } from "@/common/utils/images";
import { Team } from "@/types/teams/teams";

interface TeamsTableItemProps extends Team {
  rank: number;
}

const TeamsTableItem = ({
  team_id,
  rating,
  wins,
  losses,
  last_match_time,
  name,
  tag,
  logo_url,
  rank,
}: TeamsTableItemProps) => (
  <Link
    href={`/teams/${team_id}`}
    className="table-row group grid grid-cols-[3rem_minmax(0,1fr)_4.5rem] items-center gap-3 px-4 py-2.5 text-sm sm:grid-cols-[3.5rem_minmax(0,1fr)_5rem_4rem_4rem]"
  >
    <span
      className={cn(
        "font-display text-lg font-bold tabular-nums",
        rank <= 3 ? "text-gold" : "text-subtle",
      )}
    >
      {rank}
    </span>
    <span className="flex min-w-0 items-center gap-3">
      <span className="flex h-9 w-12 shrink-0 items-center justify-center">
        {logo_url ? (
          <Image
            className="max-h-9 w-auto object-contain"
            src={logo_url}
            width={48}
            height={36}
            loader={passthroughLoader}
            unoptimized
            alt=""
          />
        ) : (
          <span className="h-9 w-9 rounded bg-elevated" />
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-medium text-fg transition-colors group-hover:text-brand-strong">
          {name || tag}
        </span>
        <span className="block text-xs text-subtle">{formatDaysAgo(last_match_time)}</span>
      </span>
    </span>
    <span className="text-right font-semibold tabular-nums">{rating.toFixed(0)}</span>
    <span className="hidden text-right tabular-nums text-win sm:block">{wins}</span>
    <span className="hidden text-right tabular-nums text-loss sm:block">{losses}</span>
  </Link>
);

export default TeamsTableItem;

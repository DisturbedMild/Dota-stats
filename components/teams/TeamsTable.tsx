"use client";

import { useMemo, useState } from "react";

import { useTeams } from "@/common/api";
import TeamsTableItem from "@/components/teams/TeamsTableItem";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { SearchIcon } from "@/components/ui/icons";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";
import { Team } from "@/types/teams/teams";

const PAGE_SIZE = 50;

const TeamsTable = () => {
  const { isLoading, data: teams, error, refetch } = useTeams();
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const ranked = useMemo(
    () =>
      Array.isArray(teams)
        ? (teams as Team[]).map((team, index) => ({ team, rank: index + 1 }))
        : [],
    [teams],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ranked;
    return ranked.filter(({ team }) =>
      `${team.name ?? ""} ${team.tag ?? ""}`.toLowerCase().includes(q),
    );
  }, [ranked, query]);

  if (isLoading) return <SkeletonTable rows={12} />;
  if (error) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="space-y-4">
      <label className="relative block max-w-sm">
        <span className="sr-only">Filter teams</span>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(PAGE_SIZE);
          }}
          placeholder="Filter by team name or tag…"
          className="input pl-9"
        />
      </label>

      <div className="card overflow-hidden">
        <div className="table-head grid grid-cols-[3rem_minmax(0,1fr)_4.5rem] items-center gap-3 px-4 py-2.5 sm:grid-cols-[3.5rem_minmax(0,1fr)_5rem_4rem_4rem]">
          <span>Rank</span>
          <span>Team</span>
          <span className="text-right">Rating</span>
          <span className="hidden text-right sm:block">Wins</span>
          <span className="hidden text-right sm:block">Losses</span>
        </div>
        {filtered.slice(0, visible).map(({ team, rank }) => (
          <TeamsTableItem key={team.team_id} rank={rank} {...team} />
        ))}
        {filtered.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-muted">No teams match “{query}”.</p>
        )}
      </div>

      {filtered.length > visible && (
        <div className="flex justify-center">
          <button type="button" className="btn-ghost border border-line" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Show more teams
          </button>
        </div>
      )}
    </div>
  );
};

export default TeamsTable;

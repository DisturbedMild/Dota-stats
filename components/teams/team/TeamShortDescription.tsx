"use client";

import Image from "next/image";
import { useParams } from "next/navigation";

import { useTeamDescription } from "@/common/api";
import { cn } from "@/common/utils/cn";
import { passthroughLoader } from "@/common/utils/images";
import { Skeleton } from "@/components/ui/loaders/Skeleton";

const Stat = ({ label, value, className }: { label: string; value: React.ReactNode; className?: string }) => (
  <div className="rounded-lg border border-line/70 bg-base/50 px-4 py-2">
    <p className="text-xxs font-semibold uppercase tracking-wider text-subtle">{label}</p>
    <p className={cn("font-display text-2xl font-bold tabular-nums", className)}>{value}</p>
  </div>
);

const TeamShortDescription = () => {
  const { teamId } = useParams<{ teamId: string }>();
  const { data: team, isLoading } = useTeamDescription(teamId);

  if (isLoading) {
    return (
      <div className="card mb-6 flex items-center gap-6 p-6">
        <Skeleton className="h-20 w-28" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-12 w-2/3" />
        </div>
      </div>
    );
  }

  if (!team) return null;

  const games = (team.wins ?? 0) + (team.losses ?? 0);
  const winrate = games ? (team.wins * 100) / games : 0;

  return (
    <header className="card relative mb-6 flex flex-col gap-6 overflow-hidden p-6 sm:flex-row sm:items-center">
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-brand/15 blur-3xl" />
      <div className="relative flex h-24 w-32 shrink-0 items-center justify-center rounded-xl bg-base/60 p-3">
        {team.logo_url ? (
          <Image
            src={team.logo_url}
            alt={team.name}
            width={112}
            height={72}
            loader={passthroughLoader}
            unoptimized
            className="max-h-full w-auto object-contain"
          />
        ) : (
          <span className="font-display text-2xl font-bold text-subtle">{team.tag}</span>
        )}
      </div>
      <div className="relative min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="page-title truncate">{team.name}</h1>
          {team.tag && <span className="chip">{team.tag}</span>}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Stat label="Rating" value={Math.round(team.rating ?? 0)} className="text-gold" />
          <Stat label="Wins" value={team.wins} className="text-win" />
          <Stat label="Losses" value={team.losses} className="text-loss" />
          <Stat label="Win rate" value={`${winrate.toFixed(1)}%`} />
        </div>
      </div>
    </header>
  );
};

export default TeamShortDescription;

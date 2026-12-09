"use client";

import { usePublicMatches } from "@/common/api";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { Skeleton } from "@/components/ui/loaders/Skeleton";

import MatchItem from "./MatchItem";

export interface MatchProps {
  match_id: number;
  radiant_win: number | boolean;
  duration: number;
  radiant_team: number[];
  dire_team: number[];
}

const MATCH_COUNT = 8;

const AsideMatches = () => {
  const { isLoading, data: matches, error, refetch } = usePublicMatches();

  return (
    <aside className="lg:sticky lg:top-20 lg:self-start" aria-labelledby="latest-matches">
      <h2
        id="latest-matches"
        className="mb-3 flex items-center gap-2 font-display text-lg font-semibold"
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
        High-rank public matches
      </h2>
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : error || !Array.isArray(matches) ? (
        <ErrorState message="Live matches are unavailable right now." onRetry={() => refetch()} />
      ) : (
        <div className="space-y-3">
          {matches.slice(0, MATCH_COUNT).map((match: MatchProps) => (
            <MatchItem key={match.match_id} match={match} />
          ))}
        </div>
      )}
    </aside>
  );
};

export default AsideMatches;

"use client";

import { useParams } from "next/navigation";

import { useTeamHeroes, useTeamMatches, useTeamPlayers } from "@/common/api";
import TeamMatches from "@/components/teams/team/teamMatches";
import TeamMostPopularHeroes from "@/components/teams/team/teamMostPopularHeroes";
import TeamPlayers from "@/components/teams/team/teamPlayers";
import TeamShortDescription from "@/components/teams/team/TeamShortDescription";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

const TeamPage = () => {
  const { teamId } = useParams<{ teamId: string }>();

  const players = useTeamPlayers(teamId);
  const heroes = useTeamHeroes(teamId);
  const matches = useTeamMatches(teamId);

  return (
    <section>
      <TeamShortDescription />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {matches.isLoading ? <SkeletonTable rows={12} /> : <TeamMatches matches={matches.data} />}
        <aside className="flex flex-col gap-6">
          {players.isLoading ? <SkeletonTable rows={5} /> : <TeamPlayers players={players.data} />}
          {heroes.isLoading ? <SkeletonTable rows={8} /> : <TeamMostPopularHeroes heroes={heroes.data} />}
        </aside>
      </div>
    </section>
  );
};

export default TeamPage;

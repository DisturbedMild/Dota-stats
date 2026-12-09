import type { ITeamMatch } from "@/common/types";

import TeamMatch from "./teamMatch";

interface TeamMatchesProps {
  matches?: ITeamMatch[];
}

const TeamMatches = ({ matches }: TeamMatchesProps) => (
  <section className="card overflow-hidden">
    <h2 className="card-header">Recent matches</h2>
    <div className="table-head hidden grid-cols-[minmax(0,1fr)_5rem_5rem_minmax(0,12rem)] gap-3 px-4 py-2 sm:grid">
      <span>Match</span>
      <span className="text-center">Result</span>
      <span className="text-center">Duration</span>
      <span>Opponent</span>
    </div>
    {matches?.slice(0, 20).map((match) => <TeamMatch key={match.match_id} {...match} />)}
  </section>
);

export default TeamMatches;

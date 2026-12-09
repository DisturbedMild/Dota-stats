import { ITeamPlayer } from "@/common/types";
import TeamPlayer from "@/components/teams/team/teamPlayer";

interface TeamPlayersProps {
  players?: ITeamPlayer[];
}

const TeamPlayers = ({ players }: TeamPlayersProps) => {
  const current = players?.filter((player) => player.is_current_team_member) ?? [];

  return (
    <section className="card overflow-hidden">
      <h2 className="card-header">Current roster</h2>
      <div className="table-head grid grid-cols-[minmax(0,1fr)_4rem_4.5rem] gap-3 px-4 py-2">
        <span>Player</span>
        <span className="text-right">Games</span>
        <span className="text-right">Win %</span>
      </div>
      {current.map((player, index) => (
        <TeamPlayer key={player.account_id || `anonymous-${index}`} {...player} />
      ))}
      {current.length === 0 && (
        <p className="px-4 py-6 text-center text-sm text-muted">No roster data.</p>
      )}
    </section>
  );
};

export default TeamPlayers;

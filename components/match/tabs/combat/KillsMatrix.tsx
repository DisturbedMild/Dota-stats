import HeroAvatar from "../shared/HeroAvatar";
import PlayerCell from "../shared/PlayerCell";
import TeamHeading from "../shared/TeamHeading";
import { MatchPlayer, TeamSide } from "../shared/types";

interface KillsMatrixProps {
  side: TeamSide;
  teamName: string;
  players: MatchPlayer[];
  enemies: MatchPlayer[];
}

/** How many times each player killed each enemy hero. Cell shade is a single-hue magnitude. */
const KillsMatrix = ({ side, teamName, players, enemies }: KillsMatrixProps) => {
  const counts = players.map((player) =>
    enemies.map((enemy) => (enemy.hero ? (player.raw.killed?.[enemy.hero.name] ?? 0) : 0)),
  );
  const max = Math.max(1, ...counts.flat());

  return (
    <section className="mb-8">
      <TeamHeading side={side} name={teamName} suffix="Kills by enemy hero" />
      <div className="card overflow-x-auto">
        <table className="w-full text-xls">
          <thead className="table-head">
            <tr>
              <th scope="col" className="px-4 py-2 text-left">Player</th>
              {enemies.map((enemy) => (
                <th key={enemy.slot} scope="col" className="px-2 py-2">
                  <div className="flex justify-center">
                    <HeroAvatar hero={enemy.hero} width={48} />
                  </div>
                </th>
              ))}
              <th scope="col" className="px-3 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, row) => (
              <tr key={player.slot} className="table-row">
                <td className="px-4 py-2">
                  <PlayerCell player={player} />
                </td>
                {counts[row].map((count, column) => (
                  <td key={enemies[column].slot} className="px-2 py-2 text-center">
                    <span
                      className="inline-flex items-center justify-center w-10 h-8 rounded tabular-nums"
                      style={{
                        backgroundColor: count ? `rgb(var(--color-link) / ${0.15 + (0.75 * count) / max})` : "transparent",
                      }}
                      title={`${player.heroName} killed ${enemies[column].heroName} ${count} time${count === 1 ? "" : "s"}`}
                    >
                      {count || <span className="text-subtle">0</span>}
                    </span>
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-medium tabular-nums">{player.raw.kills}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default KillsMatrix;

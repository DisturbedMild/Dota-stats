import React from "react";

import PlayerCell from "./PlayerCell";
import TeamHeading from "./TeamHeading";
import { MatchPlayer, TeamSide } from "./types";

export interface StatColumn {
  key: string;
  label: string;
  /** Shown as a native tooltip on the header. */
  description?: string;
  render: (player: MatchPlayer) => React.ReactNode;
  className?: string;
}

interface TeamStatTableProps {
  side: TeamSide;
  teamName: string;
  players: MatchPlayer[];
  columns: StatColumn[];
  suffix?: string;
}

const TeamStatTable = ({ side, teamName, players, columns, suffix }: TeamStatTableProps) => (
  <section className="mb-8">
    <TeamHeading side={side} name={teamName} suffix={suffix} />
    <div className="card overflow-x-auto">
      <table className="w-full text-xls">
        <thead className="table-head">
          <tr>
            <th scope="col" className="px-4 py-3 text-left">Player</th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                title={column.description}
                className={`px-3 py-3 text-center whitespace-nowrap ${column.description ? "cursor-help" : ""}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {players.map((player) => (
            <tr key={player.slot} className="table-row">
              <td className="px-4 py-2">
                <PlayerCell player={player} />
              </td>
              {columns.map((column) => (
                <td key={column.key} className={`px-3 py-2 text-center whitespace-nowrap ${column.className ?? ""}`}>
                  {column.render(player)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default TeamStatTable;

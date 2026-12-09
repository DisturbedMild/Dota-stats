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
    <div className="overflow-x-auto rounded border border-main/40">
      <table className="w-full text-xls">
        <thead className="text-white uppercase bg-gradient-to-r from-secondary to-teal">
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
            <tr key={player.slot} className="border-t border-secondary hover:bg-neutral-500/20">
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

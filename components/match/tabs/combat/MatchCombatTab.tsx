import { formatNumber } from "../shared/format";
import { inflictorName } from "../shared/names";
import NotParsedNotice from "../shared/NotParsedNotice";
import TeamStatTable, { StatColumn } from "../shared/TeamStatTable";
import { useMatchPlayers } from "../shared/useMatchPlayers";

import KillsMatrix from "./KillsMatrix";

const TopSources = ({ sources }: { sources?: Record<string, number> | null }) => {
  if (!sources) return <span className="text-neutral-500">-</span>;
  const top = Object.entries(sources)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);
  if (top.length === 0) return <span className="text-neutral-500">-</span>;
  return (
    <ul className="flex flex-col items-start gap-0.5 text-left">
      {top.map(([key, value]) => (
        <li key={key} className="flex gap-2 w-full">
          <span className="text-neutral-300 truncate max-w-[140px]">{inflictorName(key)}</span>
          <span className="ml-auto tabular-nums text-white">{formatNumber(value)}</span>
        </li>
      ))}
    </ul>
  );
};

const columns: StatColumn[] = [
  { key: "k", label: "K", render: (p) => <span className="text-green">{p.raw.kills}</span> },
  { key: "d", label: "D", render: (p) => <span className="text-error">{p.raw.deaths}</span> },
  { key: "a", label: "A", render: (p) => <span className="text-teal">{p.raw.assists}</span> },
  { key: "hd", label: "Hero dmg", render: (p) => formatNumber(p.raw.hero_damage) },
  { key: "hh", label: "Healing", render: (p) => formatNumber(p.raw.hero_healing) },
  { key: "td", label: "Tower dmg", render: (p) => formatNumber(p.raw.tower_damage) },
  {
    key: "sources",
    label: "Top damage sources",
    description: "Abilities, items and attacks that dealt the most damage",
    render: (p) => <TopSources sources={p.raw.damage_inflictor} />,
  },
];

const MatchCombatTab = () => {
  const { radiant, dire, radiantName, direName, isParsed, match } = useMatchPlayers();

  return (
    <div>
      <TeamStatTable side="radiant" teamName={radiantName} players={radiant} columns={columns} suffix="Combat" />
      <TeamStatTable side="dire" teamName={direName} players={dire} columns={columns} suffix="Combat" />
      {isParsed ? (
        <>
          <KillsMatrix side="radiant" teamName={radiantName} players={radiant} enemies={dire} />
          <KillsMatrix side="dire" teamName={direName} players={dire} enemies={radiant} />
        </>
      ) : (
        <NotParsedNotice matchId={match.match_id} what="the kills breakdown and damage sources" />
      )}
    </div>
  );
};

export default MatchCombatTab;

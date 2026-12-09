import { formatDecimal, formatNumber } from "../shared/format";
import TeamStatTable, { StatColumn } from "../shared/TeamStatTable";
import { MatchPlayer } from "../shared/types";
import { useMatchPlayers } from "../shared/useMatchPlayers";

const BENCHMARKS: { key: string; label: string; description: string; digits?: number }[] = [
  { key: "gold_per_min", label: "GPM", description: "Gold per minute" },
  { key: "xp_per_min", label: "XPM", description: "Experience per minute" },
  { key: "kills_per_min", label: "Kills/min", description: "Kills per minute", digits: 2 },
  { key: "last_hits_per_min", label: "LH/min", description: "Last hits per minute", digits: 1 },
  { key: "hero_damage_per_min", label: "HD/min", description: "Hero damage per minute" },
  { key: "hero_healing_per_min", label: "HH/min", description: "Hero healing per minute" },
  { key: "tower_damage", label: "TD", description: "Tower damage" },
  { key: "stuns_per_min", label: "Stuns/min", description: "Seconds of stun dealt per minute", digits: 2 },
  { key: "lhten", label: "LH@10", description: "Last hits at 10 minutes" },
];

/** Percentile meter: one hue, the fill length is the magnitude. */
const PercentileCell = ({ raw, pct, digits }: { raw?: number | null; pct?: number | null; digits?: number }) => {
  if (raw === null || raw === undefined) return <span className="text-neutral-500">-</span>;
  const percent = pct === null || pct === undefined ? undefined : Math.round(pct * 100);
  return (
    <div className="flex flex-col items-center gap-1 min-w-[64px]">
      <span className="text-white tabular-nums">{digits ? formatDecimal(raw, digits) : formatNumber(raw)}</span>
      {percent !== undefined ? (
        <div className="flex items-center gap-1.5 w-full" title={`Better than ${percent}% of players on this hero`}>
          <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-light-blue" style={{ width: `${percent}%` }} />
          </div>
          <span className="text-xxs text-neutral-400 tabular-nums w-7 text-right">{percent}%</span>
        </div>
      ) : null}
    </div>
  );
};

const columns: StatColumn[] = BENCHMARKS.map((benchmark) => ({
  key: benchmark.key,
  label: benchmark.label,
  description: `${benchmark.description}. The bar shows the percentile against other players of the same hero.`,
  render: (player: MatchPlayer) => {
    const value = player.raw.benchmarks?.[benchmark.key];
    return <PercentileCell raw={value?.raw} pct={value?.pct} digits={benchmark.digits} />;
  },
}));

const MatchBenchmarksTab = () => {
  const { radiant, dire, radiantName, direName } = useMatchPlayers();

  return (
    <div>
      <p className="mb-6 text-xls text-neutral-400">
        Each stat is compared with recent public games on the same hero. The percentage is the share of those games
        this player beat.
      </p>
      <TeamStatTable side="radiant" teamName={radiantName} players={radiant} columns={columns} suffix="Benchmarks" />
      <TeamStatTable side="dire" teamName={direName} players={dire} columns={columns} suffix="Benchmarks" />
    </div>
  );
};

export default MatchBenchmarksTab;

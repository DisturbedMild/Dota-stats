"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import ChartTooltipBox from "../shared/ChartTooltip";
import { CHART_AXIS, CHART_BAR_CURSOR, CHART_GRID, CHART_SURFACE, PLAYER_SERIES_COLORS } from "../shared/colors";
import { formatAxis, formatNumber } from "../shared/format";
import { legendFormatter } from "../shared/legendFormatter";
import { MatchPlayer } from "../shared/types";

/** OpenDota gold_reasons keys grouped into the sources players care about. */
const SOURCES = [
  { key: "creeps", label: "Lane creeps", reasons: ["13"] },
  { key: "heroes", label: "Hero kills", reasons: ["12"] },
  { key: "neutrals", label: "Neutrals & Roshan", reasons: ["14", "15"] },
  { key: "buildings", label: "Buildings", reasons: ["11"] },
  { key: "other", label: "Other", reasons: [] as string[] },
] as const;

const KNOWN_REASONS = new Set<string>(SOURCES.flatMap((source) => [...source.reasons]));

type Row = { name: string } & Record<string, number | string>;

const toRow = (player: MatchPlayer): Row => {
  const reasons: Record<string, number> = player.raw.gold_reasons ?? {};
  const row: Row = { name: player.heroName };
  for (const source of SOURCES) {
    if (source.key === "other") {
      row.other = Object.entries(reasons)
        .filter(([reason, value]) => !KNOWN_REASONS.has(reason) && value > 0)
        .reduce((sum, [, value]) => sum + value, 0);
    } else {
      row[source.key] = source.reasons.reduce((sum, reason) => sum + Math.max(0, reasons[reason] ?? 0), 0);
    }
  }
  return row;
};

interface GoldTooltipProps {
  active?: boolean;
  label?: string;
  payload?: { name: string; value: number; color: string }[];
}

const GoldTooltip = ({ active, payload, label }: GoldTooltipProps) => {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((sum, item) => sum + (item.value ?? 0), 0);
  return (
    <ChartTooltipBox
      title={`${label} · ${formatNumber(total)} gold`}
      rows={payload.map((item) => ({
        label: item.name,
        value: formatNumber(item.value),
        color: item.color,
      }))}
    />
  );
};

const GoldSourcesChart = ({ players }: { players: MatchPlayer[] }) => {
  const data = players.map(toRow);

  return (
    <section className="card mb-8 p-4 sm:p-6">
      <h3 className="mb-1 font-display text-sm font-semibold uppercase tracking-wider text-fg">Where the gold came from</h3>
      <p className="mb-4 text-xls text-muted">Gold earned by source for every hero, Radiant first.</p>
      <ResponsiveContainer width="100%" height={Math.max(320, data.length * 40)}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 24, bottom: 0, left: 8 }} barCategoryGap={8}>
          <CartesianGrid stroke={CHART_GRID} horizontal={false} />
          <XAxis type="number" tickFormatter={formatAxis} stroke={CHART_AXIS} tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" width={140} stroke={CHART_AXIS} tick={{ fontSize: 12 }} />
          <Tooltip content={<GoldTooltip />} cursor={{ fill: CHART_BAR_CURSOR }} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} formatter={legendFormatter} />
          {SOURCES.map((source, index) => (
            <Bar
              key={source.key}
              dataKey={source.key}
              name={source.label}
              stackId="gold"
              fill={PLAYER_SERIES_COLORS[index]}
              stroke={CHART_SURFACE}
              strokeWidth={2}
              radius={index === SOURCES.length - 1 ? [0, 4, 4, 0] : 0}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
};

export default GoldSourcesChart;

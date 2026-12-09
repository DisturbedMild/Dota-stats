"use client";

import { useState } from "react";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import ChartTooltipBox from "../shared/ChartTooltip";
import { CHART_AXIS, CHART_CURSOR, CHART_GRID, CHART_SURFACE, PLAYER_SERIES_COLORS } from "../shared/colors";
import { formatAxis, formatNumber } from "../shared/format";
import { legendFormatter } from "../shared/legendFormatter";
import TeamHeading from "../shared/TeamHeading";
import { MatchPlayer, TeamSide } from "../shared/types";

import SegmentedControl from "./SegmentedControl";

type Metric = "gold_t" | "xp_t" | "lh_t";

const METRICS: { value: Metric; label: string; unit: string }[] = [
  { value: "gold_t", label: "Gold", unit: "gold" },
  { value: "xp_t", label: "Experience", unit: "XP" },
  { value: "lh_t", label: "Last hits", unit: "LH" },
];

interface TeamPanelProps {
  side: TeamSide;
  teamName: string;
  players: MatchPlayer[];
  metric: Metric;
  maxValue: number;
}

const TeamPanel = ({ side, teamName, players, metric, maxValue }: TeamPanelProps) => {
  const length = Math.max(0, ...players.map((p) => p.raw[metric]?.length ?? 0));
  const data = Array.from({ length }, (_, minute) => {
    const row: Record<string, number> = { minute };
    players.forEach((player) => {
      const value = player.raw[metric]?.[minute];
      if (value !== undefined) row[`p${player.slot}`] = value;
    });
    return row;
  });
  const unit = METRICS.find((m) => m.value === metric)?.unit ?? "";

  return (
    <div className="min-w-0">
      <TeamHeading side={side} name={teamName} />
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid stroke={CHART_GRID} vertical={false} />
          <XAxis
            dataKey="minute"
            stroke={CHART_AXIS}
            tick={{ fontSize: 12 }}
            tickFormatter={(minute) => `${minute}'`}
            interval="preserveStartEnd"
            minTickGap={24}
          />
          <YAxis
            stroke={CHART_AXIS}
            tick={{ fontSize: 12 }}
            tickFormatter={formatAxis}
            width={52}
            domain={[0, maxValue]}
            allowDataOverflow={false}
          />
          <Tooltip
            cursor={{ stroke: CHART_CURSOR }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const rows = [...payload]
                .sort((a, b) => Number(b.value) - Number(a.value))
                .map((item) => ({
                  label: String(item.name),
                  value: `${formatNumber(Number(item.value))} ${unit}`,
                  color: String(item.color),
                }));
              return <ChartTooltipBox title={`Minute ${label}`} rows={rows} />;
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 4 }} iconType="plainline" formatter={legendFormatter} />
          {players.map((player, index) => (
            <Line
              key={player.slot}
              type="monotone"
              dataKey={`p${player.slot}`}
              name={player.heroName}
              stroke={PLAYER_SERIES_COLORS[index % PLAYER_SERIES_COLORS.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: CHART_SURFACE, strokeWidth: 2 }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

interface PlayerProgressChartProps {
  radiant: MatchPlayer[];
  dire: MatchPlayer[];
  radiantName: string;
  direName: string;
}

/** Per-hero progression, one panel per team on a shared scale so the two compare directly. */
const PlayerProgressChart = ({ radiant, dire, radiantName, direName }: PlayerProgressChartProps) => {
  const [metric, setMetric] = useState<Metric>("gold_t");
  const maxValue = Math.max(1, ...[...radiant, ...dire].flatMap((p) => p.raw[metric] ?? []));
  const niceMax = Math.ceil(maxValue / 10 ** Math.floor(Math.log10(maxValue))) * 10 ** Math.floor(Math.log10(maxValue));

  return (
    <section className="card mb-8 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-fg">Hero progression</h3>
          <p className="text-xls text-muted">Running totals per minute. Both teams use the same scale.</p>
        </div>
        <SegmentedControl label="Progression metric" value={metric} onChange={setMetric} options={METRICS} />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <TeamPanel side="radiant" teamName={radiantName} players={radiant} metric={metric} maxValue={niceMax} />
        <TeamPanel side="dire" teamName={direName} players={dire} metric={metric} maxValue={niceMax} />
      </div>
    </section>
  );
};

export default PlayerProgressChart;

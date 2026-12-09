"use client";

import { useId, useState } from "react";
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import ChartTooltipBox from "../shared/ChartTooltip";
import { CHART_AXIS, CHART_GRID, TEAM_COLORS } from "../shared/colors";
import { formatAxis, formatNumber } from "../shared/format";

import SegmentedControl from "./SegmentedControl";

type Metric = "gold" | "xp";

interface AdvantageChartProps {
  goldAdvantage: number[];
  xpAdvantage: number[];
  radiantName: string;
  direName: string;
}

/**
 * Radiant lead over time. One series, diverging around zero:
 * above the line Radiant leads (blue), below it Dire leads (orange).
 */
const AdvantageChart = ({ goldAdvantage, xpAdvantage, radiantName, direName }: AdvantageChartProps) => {
  const [metric, setMetric] = useState<Metric>("gold");
  const gradientId = useId().replace(/:/g, "");
  const series = metric === "gold" ? goldAdvantage : xpAdvantage;
  const data = series.map((value, minute) => ({ minute, value }));

  const max = Math.max(0, ...series);
  const min = Math.min(0, ...series);
  const zeroOffset = max === min ? 0.5 : max / (max - min);
  const unit = metric === "gold" ? "gold" : "XP";

  return (
    <section className="mb-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-sm font-medium text-white">Team advantage</h3>
          <p className="text-xls text-neutral-400">
            <span className="inline-block w-2.5 h-2.5 mr-1 rounded-sm align-middle" style={{ backgroundColor: TEAM_COLORS.radiant }} />
            Above zero: {radiantName} ahead
            <span className="inline-block w-2.5 h-2.5 ml-4 mr-1 rounded-sm align-middle" style={{ backgroundColor: TEAM_COLORS.dire }} />
            Below zero: {direName} ahead
          </p>
        </div>
        <SegmentedControl
          label="Advantage metric"
          value={metric}
          onChange={setMetric}
          options={[
            { value: "gold", label: "Net worth" },
            { value: "xp", label: "Experience" },
          ]}
        />
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{ top: 8, right: 24, bottom: 8, left: 8 }}>
          <defs>
            <linearGradient id={`fill-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset={zeroOffset} stopColor={TEAM_COLORS.radiant} stopOpacity={0.35} />
              <stop offset={zeroOffset} stopColor={TEAM_COLORS.dire} stopOpacity={0.35} />
            </linearGradient>
            <linearGradient id={`stroke-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset={zeroOffset} stopColor={TEAM_COLORS.radiant} />
              <stop offset={zeroOffset} stopColor={TEAM_COLORS.dire} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={CHART_GRID} vertical={false} />
          <XAxis
            dataKey="minute"
            stroke={CHART_AXIS}
            tick={{ fontSize: 12 }}
            tickFormatter={(minute) => `${minute}'`}
            interval="preserveStartEnd"
            minTickGap={24}
          />
          <YAxis stroke={CHART_AXIS} tick={{ fontSize: 12 }} tickFormatter={formatAxis} width={56} />
          <ReferenceLine y={0} stroke="rgba(255,255,255,0.5)" />
          <Tooltip
            cursor={{ stroke: "rgba(255,255,255,0.4)" }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const value = Number(payload[0].value);
              const leader = value >= 0 ? radiantName : direName;
              return (
                <ChartTooltipBox
                  title={`Minute ${label}`}
                  rows={[
                    {
                      label: value === 0 ? "Even" : `${leader} ahead`,
                      value: `${formatNumber(Math.abs(value))} ${unit}`,
                      color: value >= 0 ? TEAM_COLORS.radiant : TEAM_COLORS.dire,
                    },
                  ]}
                />
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={`url(#stroke-${gradientId})`}
            strokeWidth={2}
            fill={`url(#fill-${gradientId})`}
            baseValue={0}
            isAnimationActive={false}
            activeDot={{ r: 4, stroke: "#1B262C", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </section>
  );
};

export default AdvantageChart;

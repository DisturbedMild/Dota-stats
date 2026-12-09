"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS: Record<string, string> = {
  GOLD_PER_MIN: "#f6fd00",
  XP_PER_MIN: "#4169E1",
  KILLS_PER_MIN: "#a50505",
  LAST_HITS_PER_MIN: "#BCE9EA",
  HERO_DAMAGE_PER_MIN: "#C70039",
  HERO_HEALING_PER_MIN: "#ABE93C",
  TOWER_DAMAGE: "#F06D0C",
};

// @ts-expect-error: Unreachable code error
const CustomTooltip = (props) => {
  if (props && props.payload.length > 0) {
    return (
      <div className="rounded-lg border border-line bg-surface/95 px-3 py-2 text-xs shadow-card">
        <p className="label">{`${props?.label}`}</p>
        <p className="desc capitalize">
          {props?.name.replaceAll("_", " ")}:{" "}
          <span>{props.payload[0].value.toFixed(2)}</span>
        </p>
      </div>
    );
  }
};

type HeroBenchmarksItemProps = {
  percentile: number;
  value: number;
};

const HeroBenchmarksItem = ({
  name,
  result,
}: {
  name: string;
  result: HeroBenchmarksItemProps[];
}) => {
  return (
    <div className="card p-3 pt-4">
      <div className="mb-2 px-1 text-xxs font-semibold uppercase tracking-wider text-muted">
        {name.replaceAll("_", " ")}
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart width={400} height={250} data={result} id={name}>
          <defs>
            <linearGradient id={`${name}-UV`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="20%"
                stopColor={COLORS[name.toUpperCase()]}
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor={COLORS[name.toUpperCase()]}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgb(39 48 64)" strokeDasharray="3 3" />
          <XAxis dataKey={(data) => data.percentile * 100 + "%"} tick={{ fill: "rgb(156 165 182)", fontSize: 11 }} stroke="rgb(39 48 64)" />
          <YAxis dataKey="value" tick={{ fill: "rgb(156 165 182)", fontSize: 11 }} stroke="rgb(39 48 64)" />
          <Tooltip
            content={
              <CustomTooltip
                name={name}
                active={false}
                payload={[]}
                label={""}
              />
            }
          />
          <Area
            type="linear"
            dataKey={(data) => data.value}
            stroke={COLORS[name.toUpperCase()]}
            fillOpacity={1}
            fill={`url(#${name}-UV)`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HeroBenchmarksItem;

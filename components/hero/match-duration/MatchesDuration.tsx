"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { convertTime } from "@/common/utils/convertTime";
import { MatchDuration } from "@/types/index";

type MatchesDurationProps = {
  heroMatchesDuration: MatchDuration[];
};

// @ts-expect-error: Unreachable code error
const CustomTooltip = (props) => {
  if (props.active && props.payload && props.payload.length) {
    const { games_played, wins } = props.payload[0].payload;
    const winrate = ((wins * 100) / games_played).toFixed(2);
    return (
      <div className="rounded-lg border border-line bg-surface/95 px-3 py-2 text-xs shadow-card">
        <p className="label">{props.label} Minutes</p>
        <p className="label">{games_played} Games</p>
        <p className="label">{winrate}% Wins</p>
      </div>
    );
  }

  return null;
};

const MatchesDuration = ({ heroMatchesDuration }: MatchesDurationProps) => {
  const newHeroMatchesDuration = heroMatchesDuration.map((match) => {
    const { minutes } = convertTime(Number(match.duration_bin));
    return {
      ...match,
      duration_bin: Number(minutes),
    };
  });
  newHeroMatchesDuration.sort((a, b) => a.duration_bin - b.duration_bin);

  return (
    <>
      <h3 className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">Duration</span> Data from
        professional matches
      </h3>
      <article className="card p-4">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={newHeroMatchesDuration}
            margin={{
              top: 5,
              right: 30,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid stroke="rgb(39 48 64)" strokeDasharray="3 3" />
            <XAxis dataKey="duration_bin" unit="m" tick={{ fill: "rgb(156 165 182)", fontSize: 11 }} stroke="rgb(39 48 64)" />
            <YAxis dataKey="games_played" tick={{ fill: "rgb(156 165 182)", fontSize: 11 }} stroke="rgb(39 48 64)" />
            <Tooltip
              content={<CustomTooltip active={false} payload={[]} label={""} />}
              cursor={
                <Rectangle
                  fill="rgb(255 255 255 / 0.05)"
                  stroke="transparent"
                />
              }
            />
            <Bar background={false} dataKey="games_played">
              {newHeroMatchesDuration.map((match) => (
                <Cell
                  key={match.games_played}
                  fill={
                    (match.wins * 100) / match.games_played > 50
                      ? "rgb(74 222 128 / 0.45)"
                      : "rgb(240 180 66 / 0.45)"
                  }
                  stroke={
                    (match.wins * 100) / match.games_played > 50
                      ? "rgb(74 222 128 / 0.9)"
                      : "rgb(240 180 66 / 0.9)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </article>
    </>
  );
};

export default MatchesDuration;

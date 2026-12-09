"use client";

import { calculateWilsonScore } from "@/common/utils/calculateWilsonScore";

type HeroPlayerProps = {
  id: number;
  games: number;
  wins: number;
};

const HeroPlayerItem = ({ id, games, wins }: HeroPlayerProps) => {
  return (
    <div className="table-row flex min-w-[640px] items-center px-4 py-2.5 text-sm text-muted">
      <div className="w-6/12 font-mono text-link">{id}</div>
      <div className="w-2/12 text-center">{games}</div>
      <div className="w-2/12 text-center">
        {((wins * 100) / games).toFixed(2)}
      </div>
      <div className="w-2/12 text-center">
        {calculateWilsonScore(wins, games) + 1}
      </div>
    </div>
  );
};

export default HeroPlayerItem;

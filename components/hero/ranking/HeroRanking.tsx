"use client";

import { PlayerHeroRanking, PlayersHeroRanking } from "@/types/index";

import HeroRankingItem from "./HeroRankingItem";

type HeroRankingProps = PlayersHeroRanking;

const HeroRanking = ({ rankings }: HeroRankingProps) => {
  return (
    <>
      <h3 className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">Rankings</span>
      </h3>
      <article className="card overflow-x-auto">
        <header className="table-head flex min-w-[640px] px-4 py-2.5">
          <div className="w-3/12">RANK</div>
          <div className="w-7/12">NAME</div>
          <div className="w-2/12">SCORE</div>
        </header>
        <div>
          {rankings.map((player: PlayerHeroRanking, index) => (
            <HeroRankingItem
              key={player.account_id || `anonymous-${index}`}
              name={player.personaname}
              avatar={player.avatar}
              score={player.score}
              rank={index + 1}
              tier={player.rank_tier}
            />
          ))}
        </div>
      </article>
    </>
  );
};

export default HeroRanking;

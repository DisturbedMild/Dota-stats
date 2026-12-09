"use client";

import HeroMatchesItem from "@/components/hero/matches/HeroMatchesItem";
import { HeroMatch } from "@/types/index";

type HeroMatchesProp = {
  matches: HeroMatch[];
};

const HeroMatches = ({ matches }: HeroMatchesProp) => {
  return (
    <>
      <h3 className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">Recent</span> Data from
        professional matches
      </h3>
      <article className="card overflow-x-auto">
        <header className="table-head flex min-w-[640px] px-4 py-2.5">
          <div className="w-3/12">account id</div>
          <div className="w-2/12">duration</div>
          <div className="w-4/12">result</div>
          <div className="flex w-3/12">
            <div className="w-4/12">k</div>
            <div className="w-4/12">d</div>
            <div className="w-4/12">a</div>
          </div>
        </header>
        {matches.map((match: HeroMatch) => (
          <HeroMatchesItem key={match.match_id} match={match} />
        ))}
      </article>
    </>
  );
};

export default HeroMatches;

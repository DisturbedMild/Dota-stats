"use client";

import { useMemo, useState } from "react";

import HeroPlayerItem from "@/components/hero/players/HeroPlayerItem";
import Pagination from "@/components/ui/pagination/Pagination";
import { HeroPlayer } from "@/types/index";

type HeroPlayersProps = {
  heroPlayers: HeroPlayer[];
};

const HeroPlayers = ({ heroPlayers }: HeroPlayersProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 100;

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * postsPerPage;
    const lastPageIndex = firstPageIndex + postsPerPage;
    return heroPlayers.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, heroPlayers]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="mb-3 text-sm text-muted">
          <span className="font-medium text-fg">Players</span> Data
          from professional matches
        </h3>
        <Pagination
          siblingCount={1}
          currentPage={currentPage}
          totalCount={heroPlayers.length}
          pageSize={postsPerPage}
          onPageChange={handlePageChange}
        />
      </div>
      <article className="card overflow-x-auto">
        <header className="table-head flex min-w-[640px] px-4 py-2.5">
          <div className="w-6/12">ACCOUNT ID</div>
          <div className="w-2/12 text-center cursor-pointer">
            GAMES
          </div>
          <div className="w-2/12 text-center cursor-pointer">
            WIN %
          </div>
          <div className="w-2/12 text-center cursor-pointer">
            ADVANTAGE
          </div>
        </header>
        {currentTableData.map((player, index) => (
          <HeroPlayerItem
            // anonymous players come back with account_id 0
            key={player.account_id || `anonymous-${index}`}
            id={player.account_id}
            games={player.games_played}
            wins={player.wins}
          />
        ))}
      </article>
    </>
  );
};

export default HeroPlayers;

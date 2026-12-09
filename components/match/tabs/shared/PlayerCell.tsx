import Link from "next/link";

import HeroAvatar from "./HeroAvatar";
import { MatchPlayer } from "./types";

const PlayerCell = ({ player }: { player: MatchPlayer }) => (
  <div className="flex items-center gap-3 min-w-[180px]">
    <HeroAvatar hero={player.hero} width={56} />
    <div className="flex flex-col text-left overflow-hidden">
      {player.raw.account_id ? (
        <Link
          href={`/players/${player.raw.account_id}`}
          className="text-xls link truncate"
        >
          {player.playerName}
        </Link>
      ) : (
        <span className="text-xls text-muted truncate">{player.playerName}</span>
      )}
      <span className="text-xs text-subtle truncate">{player.heroName}</span>
    </div>
  </div>
);

export default PlayerCell;

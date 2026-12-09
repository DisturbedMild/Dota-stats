import Image from "next/image";

import { useMatch } from "@/common/context/match-context";

const MatchResultTeam = () => {
  const { radiant_win, dire_name, radiant_name } = useMatch();
  return (
    <div className="m-4">
      <span
        className={`flex gap-2 items-center w-max p-2 rounded border text-2xl ${
          radiant_win
            ? "text-win bg-win/10 border-win/40"
            : "text-loss bg-loss/10 border-loss/40"
        }`}
      >
        <Image
          src={`/icons/${radiant_win ? "radiant" : "dire"}_icon.svg`}
          alt="Dota side icon"
          width={32}
          height={32}
          className="fill-white"
        />
        {radiant_win ? radiant_name : dire_name} Victory
      </span>
    </div>
  );
};

export default MatchResultTeam;

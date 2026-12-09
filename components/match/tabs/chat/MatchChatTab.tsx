import chatWheelData from "dotaconstants/build/chat_wheel.json";

import { TEAM_COLORS } from "../shared/colors";
import { formatGameTime } from "../shared/format";
import HeroAvatar from "../shared/HeroAvatar";
import NotParsedNotice from "../shared/NotParsedNotice";
import { MatchChatMessage, MatchPlayer } from "../shared/types";
import { useMatchPlayers } from "../shared/useMatchPlayers";

const chatWheel = chatWheelData as unknown as Record<string, { message?: string; label?: string }>;

const findSender = (message: MatchChatMessage, players: MatchPlayer[]) => {
  if (message.slot !== undefined && players[message.slot]) return players[message.slot];
  if (message.player_slot !== undefined) return players.find((p) => p.raw.player_slot === message.player_slot);
  return undefined;
};

const MatchChatTab = () => {
  const { match, players } = useMatchPlayers();
  const chat = (match.chat ?? []).filter((message) => message.type === "chat" || message.type === "chatwheel");

  if (!match.od_data?.has_parsed) return <NotParsedNotice matchId={match.match_id} what="all chat" />;
  if (chat.length === 0) return <p className="my-8 text-sm text-neutral-300">Nobody used all chat in this match.</p>;

  return (
    <ul className="flex flex-col gap-1 max-w-3xl">
      {chat.map((message, index) => {
        const sender = findSender(message, players);
        const isWheel = message.type === "chatwheel";
        const text = isWheel ? (chatWheel[message.key]?.message ?? chatWheel[message.key]?.label ?? "Chat wheel") : message.key;
        return (
          <li key={`${message.time}-${index}`} className="flex items-center gap-3 px-2 py-1.5 rounded hover:bg-white/5">
            <span className="w-12 text-right text-xs text-neutral-400 tabular-nums">{formatGameTime(message.time)}</span>
            <span
              className="w-1 self-stretch rounded"
              style={{ backgroundColor: sender ? TEAM_COLORS[sender.side] : "transparent" }}
            />
            <HeroAvatar hero={sender?.hero} width={36} />
            <span className="w-32 truncate text-xls text-light-blue">{sender?.playerName ?? "Unknown"}</span>
            <span className={`text-sm ${isWheel ? "italic text-neutral-300" : "text-white"}`}>{text}</span>
          </li>
        );
      })}
    </ul>
  );
};

export default MatchChatTab;

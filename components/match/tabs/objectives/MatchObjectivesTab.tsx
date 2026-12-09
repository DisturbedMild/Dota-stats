import { TEAM_COLORS } from "../shared/colors";
import { formatGameTime } from "../shared/format";
import HeroAvatar from "../shared/HeroAvatar";
import NotParsedNotice from "../shared/NotParsedNotice";
import { useMatchPlayers } from "../shared/useMatchPlayers";

import { describeObjective, ObjectiveEvent } from "./describeObjective";

const MatchObjectivesTab = () => {
  const { match, players, radiantName, direName } = useMatchPlayers();
  const objectives = match.objectives ?? [];

  if (objectives.length === 0) return <NotParsedNotice matchId={match.match_id} what="the objectives timeline" />;

  const events = objectives
    .map((objective) => describeObjective(objective, players))
    .filter((event): event is ObjectiveEvent => event !== null)
    .sort((a, b) => a.time - b.time);

  const teamName = (event: ObjectiveEvent) =>
    event.side === "radiant" ? radiantName : event.side === "dire" ? direName : undefined;

  return (
    <div>
      <p className="mb-6 text-xls text-neutral-400">First blood, buildings, Roshan, Tormentors and couriers in game order.</p>
      <ol className="relative flex flex-col gap-2 ml-2 pl-4 border-l border-white/20">
        {events.map((event, index) => (
          <li key={`${event.time}-${index}`} className="relative flex items-center gap-3 py-1.5">
            <span
              className="absolute -left-[23px] w-3 h-3 rounded-full border-2 border-main"
              style={{ backgroundColor: event.side ? TEAM_COLORS[event.side] : "#9ca3af" }}
            />
            <span className="w-14 text-right text-xs text-neutral-400 tabular-nums">{formatGameTime(event.time)}</span>
            {event.player ? <HeroAvatar hero={event.player.hero} width={40} /> : <span className="w-10" />}
            <div className="flex flex-col">
              <span className="text-sm text-white">
                {event.player ? `${event.player.heroName} ` : teamName(event) ? `${teamName(event)} ` : ""}
                <span className="text-neutral-300">{event.title.charAt(0).toLowerCase() + event.title.slice(1)}</span>
                {event.detail ? <span className="text-neutral-400"> {event.detail}</span> : null}
              </span>
              {event.player && teamName(event) ? <span className="text-xs text-neutral-500">{teamName(event)}</span> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default MatchObjectivesTab;

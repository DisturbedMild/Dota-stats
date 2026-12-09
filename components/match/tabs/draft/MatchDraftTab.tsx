import { TEAM_COLORS } from "../shared/colors";
import { formatGameTime } from "../shared/format";
import HeroAvatar from "../shared/HeroAvatar";
import { heroById, useMatchPlayers } from "../shared/useMatchPlayers";

const MatchDraftTab = () => {
  const { match, radiantName, direName } = useMatchPlayers();
  const picksBans = [...(match.picks_bans ?? [])].sort((a, b) => a.order - b.order);

  if (picksBans.length === 0) {
    return (
      <p className="my-8 text-sm text-neutral-300">
        This match has no draft data. Drafts are recorded for Captains Mode and ranked games with a ban phase.
      </p>
    );
  }

  const timings = new Map((match.draft_timings ?? []).map((timing) => [timing.order, timing]));

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-[1fr_auto_1fr] gap-x-4 mb-3 text-xs uppercase text-neutral-400">
        <span className="text-right">{radiantName}</span>
        <span className="w-16 text-center">#</span>
        <span>{direName}</span>
      </div>
      <ol className="flex flex-col gap-1.5">
        {picksBans.map((round) => {
          const isRadiant = round.team === 0;
          const hero = heroById(round.hero_id);
          const timing = timings.get(round.order);
          const card = (
            <div
              className={`flex items-center gap-3 p-1.5 rounded bg-black/20 border-l-4 ${
                isRadiant ? "flex-row-reverse text-right" : ""
              }`}
              style={{ borderColor: isRadiant ? TEAM_COLORS.radiant : TEAM_COLORS.dire }}
            >
              <HeroAvatar hero={hero} width={64} muted={!round.is_pick} />
              <div className="flex flex-col">
                <span className={round.is_pick ? "text-white text-sm" : "text-neutral-400 text-sm line-through"}>
                  {hero?.localized_name ?? "Unknown hero"}
                </span>
                <span className="text-xs text-neutral-400">
                  {round.is_pick ? "Pick" : "Ban"}
                  {timing ? ` · took ${formatGameTime(timing.total_time_taken)}` : ""}
                  {timing && timing.extra_time > 0 ? ` · reserve ${formatGameTime(timing.extra_time)}` : ""}
                </span>
              </div>
            </div>
          );
          return (
            <li key={round.order} className="grid grid-cols-[1fr_auto_1fr] gap-x-4 items-center">
              <div>{isRadiant ? card : null}</div>
              <span className="w-16 text-center text-xs text-neutral-400 tabular-nums">{round.order + 1}</span>
              <div>{isRadiant ? null : card}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default MatchDraftTab;

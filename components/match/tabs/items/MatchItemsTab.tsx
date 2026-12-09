import ItemIcon from "../shared/ItemIcon";
import NotParsedNotice from "../shared/NotParsedNotice";
import PlayerCell from "../shared/PlayerCell";
import TeamHeading from "../shared/TeamHeading";
import { MatchPlayer, TeamSide } from "../shared/types";
import { useMatchPlayers } from "../shared/useMatchPlayers";

/** Consumables that clutter the build order once the game has started. */
const HIDDEN_AFTER_START = new Set([
  "tpscroll",
  "ward_observer",
  "ward_sentry",
  "ward_dispenser",
  "smoke_of_deceit",
  "dust",
  "tango",
  "tango_single",
  "flask",
  "clarity",
  "enchanted_mango",
  "faerie_fire",
  "blood_grenade",
  "famango",
  "great_famango",
  "greater_famango",
]);

const BuildRow = ({ player }: { player: MatchPlayer }) => {
  const log = player.raw.purchase_log ?? [];
  const starting = log.filter((entry) => entry.time <= 0);
  const build = log.filter(
    (entry) => entry.time > 0 && !HIDDEN_AFTER_START.has(entry.key) && !entry.key.startsWith("recipe_"),
  );

  return (
    <tr className="border-t border-secondary align-top">
      <td className="px-4 py-3">
        <PlayerCell player={player} />
      </td>
      <td className="px-3 py-3">
        <div className="flex flex-wrap gap-1 max-w-[200px]">
          {starting.length ? (
            starting.map((entry, index) => (
              <ItemIcon key={`${entry.key}-${index}`} itemKey={entry.key} charges={entry.charges} />
            ))
          ) : (
            <span className="text-neutral-500">-</span>
          )}
        </div>
      </td>
      <td className="px-3 py-3">
        <div className="flex flex-wrap gap-1.5">
          {build.length ? (
            build.map((entry, index) => <ItemIcon key={`${entry.key}-${index}`} itemKey={entry.key} time={entry.time} />)
          ) : (
            <span className="text-neutral-500">-</span>
          )}
        </div>
      </td>
    </tr>
  );
};

const TeamBuilds = ({ side, teamName, players }: { side: TeamSide; teamName: string; players: MatchPlayer[] }) => (
  <section className="mb-8">
    <TeamHeading side={side} name={teamName} suffix="Item builds" />
    <div className="overflow-x-auto rounded border border-main/40">
      <table className="w-full text-xls">
        <thead className="text-white uppercase bg-gradient-to-r from-secondary to-teal">
          <tr>
            <th scope="col" className="px-4 py-3 text-left">Player</th>
            <th scope="col" className="px-3 py-3 text-left">Starting items</th>
            <th scope="col" className="px-3 py-3 text-left">Purchases</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player) => (
            <BuildRow key={player.slot} player={player} />
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const MatchItemsTab = () => {
  const { radiant, dire, radiantName, direName, isParsed, match } = useMatchPlayers();

  if (!isParsed) return <NotParsedNotice matchId={match.match_id} what="the item build timeline" />;

  return (
    <div>
      <p className="mb-6 text-xls text-neutral-400">
        Purchases in order with the game time. Consumables bought after the horn and recipes are hidden.
      </p>
      <TeamBuilds side="radiant" teamName={radiantName} players={radiant} />
      <TeamBuilds side="dire" teamName={direName} players={dire} />
    </div>
  );
};

export default MatchItemsTab;

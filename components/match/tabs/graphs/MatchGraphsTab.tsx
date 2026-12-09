import NotParsedNotice from "../shared/NotParsedNotice";
import { useMatchPlayers } from "../shared/useMatchPlayers";

import AdvantageChart from "./AdvantageChart";
import PlayerProgressChart from "./PlayerProgressChart";

const MatchGraphsTab = () => {
  const { match, radiant, dire, radiantName, direName } = useMatchPlayers();
  const goldAdvantage = match.radiant_gold_adv ?? [];
  const xpAdvantage = match.radiant_xp_adv ?? [];
  const hasProgression = [...radiant, ...dire].some((p) => (p.raw.gold_t?.length ?? 0) > 0);

  if (goldAdvantage.length === 0 && !hasProgression) {
    return <NotParsedNotice matchId={match.match_id} what="the graphs" />;
  }

  return (
    <div>
      {goldAdvantage.length > 0 ? (
        <AdvantageChart
          goldAdvantage={goldAdvantage}
          xpAdvantage={xpAdvantage}
          radiantName={radiantName}
          direName={direName}
        />
      ) : null}
      {hasProgression ? (
        <PlayerProgressChart radiant={radiant} dire={dire} radiantName={radiantName} direName={direName} />
      ) : null}
    </div>
  );
};

export default MatchGraphsTab;

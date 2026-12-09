import { formatGameTime } from "../shared/format";
import NotParsedNotice from "../shared/NotParsedNotice";
import TeamStatTable, { StatColumn } from "../shared/TeamStatTable";
import { MatchPlayer } from "../shared/types";
import { useMatchPlayers } from "../shared/useMatchPlayers";

type WardLog = { time: number; ehandle?: number }[] | null | undefined;

/** Average time a ward stayed up, pairing each placement with its removal by entity handle. */
const averageLifetime = (placed: WardLog, left: WardLog, duration: number): number | undefined => {
  if (!placed || placed.length === 0) return undefined;
  const removed = new Map((left ?? []).map((entry) => [entry.ehandle, entry.time]));
  const total = placed.reduce((sum, ward) => {
    const end = ward.ehandle !== undefined ? (removed.get(ward.ehandle) ?? duration) : duration;
    return sum + Math.max(0, end - ward.time);
  }, 0);
  return total / placed.length;
};

const MatchVisionTab = () => {
  const { radiant, dire, radiantName, direName, isParsed, match } = useMatchPlayers();

  if (!isParsed) return <NotParsedNotice matchId={match.match_id} what="vision stats" />;

  const wardLogs = (p: MatchPlayer) => p.raw as unknown as { obs_log?: WardLog; obs_left_log?: WardLog; sen_log?: WardLog; sen_left_log?: WardLog };

  const columns: StatColumn[] = [
    { key: "obs_bought", label: "Obs bought", description: "Observer wards purchased", render: (p) => p.raw.purchase_ward_observer ?? 0 },
    { key: "obs_placed", label: "Obs placed", description: "Observer wards placed", render: (p) => p.raw.obs_placed ?? 0 },
    {
      key: "obs_life",
      label: "Obs lifetime",
      description: "Average time an observer ward survived",
      render: (p) => formatGameTime(averageLifetime(wardLogs(p).obs_log, wardLogs(p).obs_left_log, match.duration)),
    },
    { key: "sen_bought", label: "Sentry bought", description: "Sentry wards purchased", render: (p) => p.raw.purchase_ward_sentry ?? 0 },
    { key: "sen_placed", label: "Sentry placed", description: "Sentry wards placed", render: (p) => p.raw.sen_placed ?? 0 },
    { key: "obs_killed", label: "Obs dewarded", description: "Enemy observer wards destroyed", render: (p) => p.raw.observer_kills ?? 0 },
    { key: "sen_killed", label: "Sentry dewarded", description: "Enemy sentry wards destroyed", render: (p) => p.raw.sentry_kills ?? 0 },
  ];

  return (
    <div>
      <TeamStatTable side="radiant" teamName={radiantName} players={radiant} columns={columns} suffix="Vision" />
      <TeamStatTable side="dire" teamName={direName} players={dire} columns={columns} suffix="Vision" />
    </div>
  );
};

export default MatchVisionTab;

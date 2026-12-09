import { formatNumber, formatPercent, valueAtMinute } from "../shared/format";
import NotParsedNotice from "../shared/NotParsedNotice";
import TeamStatTable, { StatColumn } from "../shared/TeamStatTable";
import { useMatchPlayers } from "../shared/useMatchPlayers";

const LANE_ROLES: Record<number, string> = {
  1: "Safe lane",
  2: "Mid lane",
  3: "Off lane",
  4: "Jungle",
};

const columns: StatColumn[] = [
  {
    key: "lane",
    label: "Lane",
    render: (p) => {
      if (p.raw.is_roaming) return "Roaming";
      return p.raw.lane_role ? (LANE_ROLES[p.raw.lane_role] ?? "-") : "-";
    },
  },
  {
    key: "efficiency",
    label: "Lane efficiency",
    description: "Gold earned in the first 10 minutes compared with an ideal lane",
    render: (p) => formatPercent(p.raw.lane_efficiency),
  },
  {
    key: "lh10",
    label: "LH@10",
    description: "Last hits at 10 minutes",
    render: (p) => formatNumber(valueAtMinute(p.raw.lh_t, 10)),
  },
  {
    key: "dn10",
    label: "DN@10",
    description: "Denies at 10 minutes",
    render: (p) => formatNumber(valueAtMinute(p.raw.dn_t, 10)),
  },
  {
    key: "nw10",
    label: "Gold@10",
    description: "Total gold earned by 10 minutes",
    render: (p) => formatNumber(valueAtMinute(p.raw.gold_t, 10)),
  },
  {
    key: "xp10",
    label: "XP@10",
    description: "Total experience earned by 10 minutes",
    render: (p) => formatNumber(valueAtMinute(p.raw.xp_t, 10)),
  },
  {
    key: "lane_kills",
    label: "Lane kills",
    description: "Kills during the laning stage",
    render: (p) => p.raw.lane_kills ?? "-",
  },
];

const MatchLaningTab = () => {
  const { radiant, dire, radiantName, direName, isParsed, match } = useMatchPlayers();

  if (!isParsed) return <NotParsedNotice matchId={match.match_id} what="laning stats" />;

  return (
    <div>
      <TeamStatTable side="radiant" teamName={radiantName} players={radiant} columns={columns} suffix="Laning" />
      <TeamStatTable side="dire" teamName={direName} players={dire} columns={columns} suffix="Laning" />
    </div>
  );
};

export default MatchLaningTab;

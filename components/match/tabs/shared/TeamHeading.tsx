import { TEAM_COLORS } from "./colors";
import { TeamSide } from "./types";

interface TeamHeadingProps {
  side: TeamSide;
  name: string;
  suffix?: string;
}

/** Team label: a colored marker carries identity, the text stays in text colors. */
const TeamHeading = ({ side, name, suffix }: TeamHeadingProps) => (
  <h3 className="flex items-center gap-2 mb-2 text-sm">
    <span className="inline-block w-3 h-3 rounded-sm" style={{ backgroundColor: TEAM_COLORS[side] }} />
    <span className="font-medium text-white">{name}</span>
    <span className="text-neutral-400 uppercase text-xs">{side}</span>
    {suffix ? <span className="text-neutral-400">- {suffix}</span> : null}
  </h3>
);

export default TeamHeading;

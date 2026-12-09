import { TeamSide } from "./types";

interface TeamHeadingProps {
  side: TeamSide;
  name: string;
  suffix?: string;
}

/** Team label: a colored marker carries identity, the text stays in text colors. */
const TeamHeading = ({ side, name, suffix }: TeamHeadingProps) => (
  <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider">
    <span className={`inline-block h-3 w-3 rounded-sm ${side === "radiant" ? "bg-radiant" : "bg-dire"}`} />
    <span className="font-medium text-fg">{name}</span>
    <span className="chip">{side}</span>
    {suffix ? <span className="text-muted">- {suffix}</span> : null}
  </h3>
);

export default TeamHeading;

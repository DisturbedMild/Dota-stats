/**
 * Chart colors as hex, because SVG attributes in Recharts can't read the CSS
 * variables in app/globals.css. Keep these in sync with the design tokens.
 *
 * Validated with the dataviz palette checker against the surface (#11151D):
 * the five player slots pass every check, and the team pair (the site's
 * radiant/dire tokens) passes CVD separation. Charts still label sides in text.
 */
export const TEAM_COLORS = {
  radiant: "#5ccd78", // --color-radiant
  dire: "#ee524a", // --color-dire
} as const;

/** Fixed order, one per player slot within a team (never cycled past five). */
export const PLAYER_SERIES_COLORS = ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b"] as const;

export const CHART_SURFACE = "#11151d"; // --color-surface
export const CHART_GRID = "#273040"; // --color-line
export const CHART_AXIS = "#9ca5b6"; // --color-muted
export const CHART_REFERENCE = "#687285"; // --color-subtle
export const CHART_CURSOR = "rgba(156, 165, 182, 0.4)";
export const CHART_BAR_CURSOR = "rgba(33, 41, 56, 0.6)"; // --color-hover

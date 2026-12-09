/**
 * Chart colors, validated with the dataviz palette checker against the app
 * surface (#1B262C): all checks pass for the five player slots, and the team pair
 * is CVD-safe (blue vs orange, rather than green vs red).
 */
export const TEAM_COLORS = {
  radiant: "#338ced",
  dire: "#e76624",
} as const;

/** Fixed order, one per player slot within a team (never cycled past five). */
export const PLAYER_SERIES_COLORS = ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b"] as const;

export const CHART_GRID = "rgba(255, 255, 255, 0.12)";
export const CHART_AXIS = "rgba(255, 255, 255, 0.6)";

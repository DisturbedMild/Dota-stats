export const formatNumber = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}m`;
  if (abs >= 10_000) return `${(value / 1_000).toFixed(1)}k`;
  return Math.round(value).toLocaleString("en-US");
};

export const formatDecimal = (value: number | null | undefined, digits = 1): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return value.toFixed(digits);
};

export const formatPercent = (value: number | null | undefined, digits = 0): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return `${(value * 100).toFixed(digits)}%`;
};

/** Seconds to m:ss, with a leading minus for pre-horn times. */
export const formatGameTime = (seconds: number | null | undefined): string => {
  if (seconds === null || seconds === undefined || Number.isNaN(seconds)) return "-";
  const sign = seconds < 0 ? "-" : "";
  const abs = Math.abs(Math.round(seconds));
  const minutes = Math.floor(abs / 60);
  const secs = abs % 60;
  return `${sign}${minutes}:${secs.toString().padStart(2, "0")}`;
};

/** Value at a given minute of a per-minute series (gold_t, lh_t...). */
export const valueAtMinute = (series: number[] | null | undefined, minute: number): number | undefined => {
  if (!series || series.length === 0) return undefined;
  return series[Math.min(minute, series.length - 1)];
};

/** Compact axis ticks: 950, 1.5k, 12k, 1.2m. */
export const formatAxis = (value: number): string => {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${+(value / 1_000_000).toFixed(1)}m`;
  if (abs >= 1_000) return `${+(value / 1_000).toFixed(1)}k`;
  return String(value);
};

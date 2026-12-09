import React from "react";

export interface TooltipRow {
  label: string;
  value: string;
  color?: string;
}

interface ChartTooltipBoxProps {
  title: string;
  rows: TooltipRow[];
}

/** Tooltip body shared by the match charts; values stay in text colors, a swatch carries identity. */
const ChartTooltipBox = ({ title, rows }: ChartTooltipBoxProps) => (
  <div className="px-3 py-2 rounded bg-neutral-900/95 border border-white/20 text-xs shadow-lg">
    <p className="mb-1 text-neutral-300">{title}</p>
    {rows.map((row) => (
      <p key={row.label} className="flex items-center gap-2 text-white">
        {row.color ? <span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: row.color }} /> : null}
        <span className="text-neutral-300">{row.label}</span>
        <span className="ml-auto pl-4 font-medium tabular-nums">{row.value}</span>
      </p>
    ))}
  </div>
);

export default ChartTooltipBox;

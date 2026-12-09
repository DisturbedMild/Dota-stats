import { cn } from "@/common/utils/cn";

type SkeletonProps = {
  className?: string;
  /** @deprecated use className */
  styles?: string;
};

/** A single shimmering block. Size it with Tailwind classes. */
export const Skeleton = ({ className, styles }: SkeletonProps) => (
  <div aria-hidden className={cn("skeleton h-4 w-full", className, styles)} />
);

/** A few lines of text-like placeholders. */
export const SkeletonText = ({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) => (
  <div className={cn("space-y-2", className)} aria-hidden>
    {Array.from({ length: lines }, (_, i) => (
      <Skeleton
        key={i}
        className={cn("h-3", i === lines - 1 ? "w-2/3" : "w-full")}
      />
    ))}
  </div>
);

/** Placeholder for a card with a header and table-like rows. */
export const SkeletonTable = ({
  rows = 8,
  className,
}: {
  rows?: number;
  className?: string;
}) => (
  <div
    role="status"
    aria-label="Loading"
    className={cn("card overflow-hidden", className)}
  >
    <div className="table-head flex gap-4 px-4 py-3">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="ml-auto h-3 w-12" />
      <Skeleton className="h-3 w-12" />
    </div>
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="flex items-center gap-3 border-b border-line/50 px-4 py-3 last:border-0">
        <Skeleton className="h-8 w-14 shrink-0" />
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="ml-auto h-3 w-12" />
        <Skeleton className="h-3 w-12" />
      </div>
    ))}
  </div>
);

/** Placeholder grid of image tiles (heroes, items). */
export const SkeletonGrid = ({
  count = 24,
  className,
  tileClassName = "aspect-[16/9]",
}: {
  count?: number;
  className?: string;
  tileClassName?: string;
}) => (
  <div role="status" aria-label="Loading" className={className}>
    {Array.from({ length: count }, (_, i) => (
      <Skeleton key={i} className={cn("h-auto rounded-lg", tileClassName)} />
    ))}
  </div>
);

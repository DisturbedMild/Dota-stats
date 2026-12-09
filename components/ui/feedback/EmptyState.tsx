import { cn } from "@/common/utils/cn";

type EmptyStateProps = {
  title: string;
  message?: string;
  className?: string;
  children?: React.ReactNode;
};

const EmptyState = ({ title, message, className, children }: EmptyStateProps) => (
  <div className={cn("card flex flex-col items-center gap-2 px-6 py-16 text-center", className)}>
    <p className="font-display text-xl font-semibold text-fg">{title}</p>
    {message && <p className="max-w-md text-sm text-muted">{message}</p>}
    {children}
  </div>
);

export default EmptyState;

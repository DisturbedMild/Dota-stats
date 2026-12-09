import { cn } from "@/common/utils/cn";
import { AlertIcon } from "@/components/ui/icons";

type ErrorStateProps = {
  title?: string;
  message?: string;
  className?: string;
  onRetry?: () => void;
};

const ErrorState = ({
  title = "Something went wrong",
  message = "We couldn't load this data. Please try again in a moment.",
  className,
  onRetry,
}: ErrorStateProps) => (
  <div
    role="alert"
    className={cn(
      "card flex flex-col items-center gap-2 px-6 py-10 text-center",
      className,
    )}
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-loss/10 text-loss">
      <AlertIcon size={20} />
    </span>
    <p className="font-display text-lg font-semibold text-fg">{title}</p>
    <p className="max-w-md text-sm text-muted">{message}</p>
    {onRetry && (
      <button type="button" className="btn-ghost mt-2" onClick={onRetry}>
        Try again
      </button>
    )}
  </div>
);

export default ErrorState;

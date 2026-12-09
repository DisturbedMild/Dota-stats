import { cn } from "@/common/utils/cn";

type PageHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

const PageHeader = ({ title, description, actions, className }: PageHeaderProps) => (
  <header
    className={cn(
      "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
      className,
    )}
  >
    <div>
      <h1 className="page-title">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </header>
);

export default PageHeader;

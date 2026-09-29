import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatBadgeProps extends React.ComponentProps<"div"> {
  label: string;
  value: number;
  icon: LucideIcon;
  tone?: "default" | "accent" | "primary";
}

export function StatBadge({
  label,
  value,
  icon: Icon,
  tone = "default",
  className,
  ...props
}: StatBadgeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-card",
        tone === "primary" && "border-primary/40",
        tone === "accent" && "border-accent/40",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-muted-foreground",
          tone === "primary" && "bg-primary/15 text-primary",
          tone === "accent" && "bg-accent/15 text-accent",
        )}
      >
        <Icon className="size-4.5" />
      </span>
      <div className="min-w-0">
        <p className="text-xl leading-none font-semibold text-foreground tabular-nums">
          {value.toLocaleString("pt-BR")}
        </p>
        <p className="mt-1 truncate text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

import { Ban, ExternalLink } from "lucide-react";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export interface UsernameCardProps extends React.ComponentProps<"div"> {
  username: string;
  deactivated?: boolean;
  onToggleDeactivated?: (username: string) => void;
}

export function UsernameCard({
  username,
  deactivated = false,
  onToggleDeactivated,
  className,
  ...props
}: UsernameCardProps) {
  const { t } = useLanguage();
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 transition-colors hover:border-primary/50",
        deactivated && "opacity-60",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <ProfileAvatar username={username} />
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-foreground">@{username}</span>
          {deactivated && (
            <span className="block text-[10px] text-destructive">{t("card.deactivatedBadge")}</span>
          )}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5">
        {onToggleDeactivated && (
          <button
            type="button"
            onClick={() => onToggleDeactivated(username)}
            aria-pressed={deactivated}
            aria-label={deactivated ? t("card.unmarkDeactivated") : t("card.markDeactivated")}
            title={deactivated ? t("card.unmarkDeactivated") : t("card.markDeactivated")}
            className={cn(
              "inline-flex items-center rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              deactivated && "border-destructive/50 text-destructive",
            )}
          >
            <Ban className="size-3.5" />
          </button>
        )}
        <a
          href={`https://www.instagram.com/${encodeURIComponent(username)}/`}
          target="_blank"
          rel="noopener noreferrer external"
          referrerPolicy="no-referrer"
          aria-label={`${t("card.openAria1")}${username}${t("card.openAria2")}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {t("card.viewProfile")}
          <ExternalLink className="size-3.5" />
        </a>
      </span>
    </div>
  );
}

import { ExternalLink } from "lucide-react";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export interface UsernameCardProps extends React.ComponentProps<"div"> {
  username: string;
}

export function UsernameCard({ username, className, ...props }: UsernameCardProps) {
  const { t } = useLanguage();
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 transition-colors hover:border-primary/50",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <ProfileAvatar username={username} />
        <span className="truncate text-sm font-medium text-foreground">@{username}</span>
      </span>
      <a
        href={`https://www.instagram.com/${encodeURIComponent(username)}/`}
        target="_blank"
        rel="noopener noreferrer external"
        referrerPolicy="no-referrer"
        aria-label={`${t("card.openAria1")}${username}${t("card.openAria2")}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {t("card.viewProfile")}
        <ExternalLink className="size-3.5" />
      </a>
    </div>
  );
}

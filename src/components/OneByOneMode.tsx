import { useState } from "react";
import { ArrowLeft, ArrowRight, Ban, ExternalLink, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { useLanguage } from "@/lib/i18n";

export interface OneByOneModeProps {
  usernames: readonly string[];
  onMarkDeactivated?: (username: string) => void;
}

/**
 * Guided mode: opens one profile at a time in a new tab so the user
 * unfollows it manually on Instagram, then moves to the next one.
 * Nothing is automated on Instagram's side.
 */
export function OneByOneMode({ usernames, onMarkDeactivated }: OneByOneModeProps) {
  const { t, locale } = useLanguage();
  const [index, setIndex] = useState(0);
  const total = usernames.length;
  const done = index >= total;
  const current = usernames[Math.min(index, total - 1)] ?? "";
  const progress = total ? Math.round((Math.min(index, total) / total) * 100) : 0;

  const openCurrent = () => {
    if (!current) return;
    window.open(
      `https://www.instagram.com/${encodeURIComponent(current)}/`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="shadow-card rounded-xl border border-primary/30 bg-card p-5">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{t("onebyone.title")}</span>
        <span className="tabular-nums">
          {Math.min(index, total).toLocaleString(locale)} {t("onebyone.of")} {total.toLocaleString(locale)}
        </span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="bg-gradient-brand h-full transition-all" style={{ width: `${progress}%` }} />
      </div>

      {done ? (
        <div className="mt-6 text-center">
          <p className="text-base font-semibold text-foreground">{t("onebyone.done")}</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => setIndex(0)}>
            <RotateCcw className="size-4" /> {t("onebyone.restart")}
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex justify-center">
            <ProfileAvatar username={current} size="lg" />
          </div>
          <p className="mt-3 text-center text-2xl font-bold text-foreground">@{current}</p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {t("onebyone.instructions")}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
              <ArrowLeft className="size-4" /> {t("onebyone.previous")}
            </Button>
            <Button size="sm" onClick={openCurrent} className="bg-gradient-brand text-primary-foreground">
              <ExternalLink className="size-4" /> {t("onebyone.open")}
            </Button>
            {onMarkDeactivated && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  // Marking hides the profile from the list, so the next
                  // one slides into this same index.
                  onMarkDeactivated(current);
                }}
              >
                <Ban className="size-4" /> {t("card.markDeactivated")}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => setIndex((i) => i + 1)}>
              {t("onebyone.next")} <ArrowRight className="size-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

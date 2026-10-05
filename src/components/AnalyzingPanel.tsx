import { useEffect, useState } from "react";
import { Check, Circle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";

const STEP_KEYS: MessageKey[] = [
  "analyzing.step1",
  "analyzing.step2",
  "analyzing.step3",
  "analyzing.step4",
];

const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"];

export interface AnalyzingPanelProps {
  followers: number;
  following: number;
  /** Milliseconds each step stays on screen before advancing. */
  stepMs?: number;
}

/**
 * Animated loading state shown while the lists are being compared.
 * The comparison itself is synchronous, so this panel keeps its own
 * step timer running and the caller holds it for a short minimum time.
 */
export function AnalyzingPanel({
  followers,
  following,
  stepMs = 600,
}: AnalyzingPanelProps) {
  const { t, locale } = useLanguage();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((current) => (current < STEP_KEYS.length - 1 ? current + 1 : current));
    }, stepMs);
    return () => window.clearInterval(id);
  }, [stepMs]);

  const progress = ((step + 1) / STEP_KEYS.length) * 100;

  return (
    <section
      className="shadow-card animate-enter rounded-2xl border border-border bg-card p-5 sm:p-7"
      role="status"
      aria-live="polite"
      aria-label={t("analyzing.aria")}
    >
      <div className="flex items-center gap-3">
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/25 motion-reduce:animate-none" />
          <Loader2 className="size-5 animate-spin text-primary motion-reduce:animate-none" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {t("analyzing.title")}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {t("analyzing.subtitle")}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground tabular-nums">
          {(followers + following).toLocaleString(locale)} @
        </span>
      </div>

      <div
        className="mt-6 h-2 w-full overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="bg-gradient-brand h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ul className="mt-5 space-y-2">
        {STEP_KEYS.map((key, index) => {
          const done = index < step;
          const active = index === step;
          return (
            <li
              key={key}
              className={cn(
                "flex items-center gap-2 text-xs transition-colors duration-200",
                done && "text-muted-foreground",
                active && "font-medium text-foreground",
                !done && !active && "text-muted-foreground/60",
              )}
            >
              {done ? (
                <Check className="size-4 shrink-0 text-primary" />
              ) : active ? (
                <Loader2 className="size-4 shrink-0 animate-spin text-primary motion-reduce:animate-none" />
              ) : (
                <Circle className="size-4 shrink-0" />
              )}
              <span>{t(key)}</span>
            </li>
          );
        })}
      </ul>

      <div
        className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
        aria-hidden="true"
      >
        {SKELETON_KEYS.map((key, index) => (
          <div
            key={key}
            className="h-11 animate-pulse rounded-xl border border-border bg-secondary/70 motion-reduce:animate-none"
            style={{ animationDelay: `${index * 90}ms` }}
          />
        ))}
      </div>
    </section>
  );
}

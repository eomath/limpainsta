import { Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Destaque opcional exibido dentro do passo. */
  tip?: string;
};

type StepListProps = {
  steps: Step[];
  /** Rótulo para leitores de tela, ex.: "passos no computador". */
  label: string;
  /** Quando false, o círculo mostra o ícone do passo em vez do número. */
  numbered?: boolean;
};

export function StepList({ steps, label, numbered = true }: StepListProps) {
  return (
    <ol aria-label={label} className="space-y-4">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="bg-gradient-brand flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-primary-foreground">
              {numbered ? (
                index + 1
              ) : (
                <step.icon className="size-5 text-primary-foreground" />
              )}
            </span>
            {numbered && <step.icon className="size-5 text-primary" />}
          </div>
          <div>
            <h2 className="font-semibold text-foreground">{step.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            {step.tip && (
              <p className="mt-3 flex gap-2 rounded-lg border border-primary/30 bg-muted/50 p-3 text-sm leading-relaxed text-foreground">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{step.tip}</span>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

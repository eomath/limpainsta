import { useLanguage, type Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { lang: Language; flag: string; label: string; aria: string }[] = [
  { lang: "pt", flag: "🇧🇷", label: "PT", aria: "Mudar o site para português" },
  { lang: "en", flag: "🇺🇸", label: "EN", aria: "Switch the site to English" },
];

/**
 * Fixed language switcher shown on every page. Portuguese (BR) is the
 * default; tapping the US flag switches the whole site to English.
 */
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="fixed top-3 right-3 z-50 flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 shadow-card backdrop-blur"
      role="group"
      aria-label="Idioma / Language"
    >
      {OPTIONS.map((option) => {
        const active = lang === option.lang;
        return (
          <button
            key={option.lang}
            type="button"
            onClick={() => setLang(option.lang)}
            aria-pressed={active}
            aria-label={option.aria}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span aria-hidden className="text-sm leading-none">
              {option.flag}
            </span>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

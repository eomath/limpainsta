import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { messages, type MessageKey } from "@/lib/messages";

export type Language = "pt" | "en";

const STORAGE_KEY = "limpainsta-lang";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  /** Translate a message key into the active language. */
  t: (key: MessageKey) => string;
  /** Locale string for number formatting (pt-BR / en-US). */
  locale: string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLanguage(): Language {
  if (typeof window === "undefined") return "pt";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode) — language still works for this session.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  }, [lang]);

  const t = useCallback((key: MessageKey) => messages[lang][key] ?? messages.pt[key] ?? key, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t, locale: lang === "en" ? "en-US" : "pt-BR" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}

import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";

const APP_LINKS: { to: string; key: MessageKey }[] = [
  { to: "/", key: "footer.analyze" },
  { to: "/exportar", key: "footer.export" },
  { to: "/pedidos", key: "footer.requests" },
];

const LEGAL_LINKS: { to: string; key: MessageKey }[] = [
  { to: "/privacidade", key: "footer.privacy" },
  { to: "/termos", key: "footer.terms" },
  { to: "/faq", key: "footer.faq" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { to: string; key: MessageKey }[];
}) {
  const { t } = useLanguage();
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {t(link.key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="mt-16 border-t border-border bg-card/50">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Instagram className="size-4 text-primary" />
            {t("footer.tagline")}
          </p>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
            {t("footer.description")}
          </p>
        </div>
        <FooterColumn title={t("footer.tools")} links={APP_LINKS} />
        <FooterColumn title={t("footer.info")} links={LEGAL_LINKS} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} {t("footer.rights")}</p>
          <p>{t("footer.independent")}</p>
        </div>
      </div>
    </footer>
  );
}

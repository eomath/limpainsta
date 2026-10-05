import { createFileRoute, Link } from "@tanstack/react-router";
import { FileCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";

const TITLE = "Termos de Uso — Quem não te segue de volta?";
const DESCRIPTION =
  "Condições de uso do analisador: ferramenta gratuita e independente, sem vínculo com o Instagram ou a Meta, fornecida como está.";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://limpainsta.site/termos" },
    ],
    links: [{ rel: "canonical", href: "https://limpainsta.site/termos" }],
  }),
  component: TermosPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

const SECTIONS: { title: MessageKey; paragraphs: MessageKey[] }[] = [
  { title: "terms.s1.title", paragraphs: ["terms.s1.p1"] },
  { title: "terms.s2.title", paragraphs: ["terms.s2.p1"] },
  { title: "terms.s3.title", paragraphs: ["terms.s3.p1"] },
  { title: "terms.s4.title", paragraphs: ["terms.s4.p1"] },
  { title: "terms.s5.title", paragraphs: ["terms.s5.p1"] },
  { title: "terms.s6.title", paragraphs: ["terms.s6.p1"] },
  { title: "terms.s7.title", paragraphs: ["terms.s7.p1"] },
];

function TermosPage() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("terms.back")}
        </Link>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <FileCheck className="size-3.5 text-primary" />
          {t("terms.badge")}
        </p>
        <h1 className="text-gradient-brand mt-5 pb-1 text-3xl font-bold tracking-tight sm:text-4xl">
          {t("terms.title")}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">{t("terms.intro")}</p>

        {SECTIONS.map((section) => (
          <Section key={section.title} title={t(section.title)}>
            {section.paragraphs.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </Section>
        ))}

        <div className="mt-10 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            {t("terms.footer1")}{" "}
            <Link to="/faq" className="font-medium text-primary underline-offset-4 hover:underline">
              {t("terms.footerFaq")}
            </Link>{" "}
            {t("terms.footerOr")}{" "}
            <Link
              to="/privacidade"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("terms.footerPrivacy")}
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

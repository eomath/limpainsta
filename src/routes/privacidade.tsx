import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";

const TITLE = "Política de Privacidade — Quem não te segue de volta?";
const DESCRIPTION =
  "Suas listas de seguidores são analisadas apenas no seu navegador. Este site não coleta, armazena nem envia nenhum dado pessoal.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://limpainsta.site/privacidade" },
    ],
    links: [{ rel: "canonical", href: "https://limpainsta.site/privacidade" }],
  }),
  component: PrivacidadePage,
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
  { title: "privacy.s1.title", paragraphs: ["privacy.s1.p1", "privacy.s1.p2"] },
  { title: "privacy.s2.title", paragraphs: ["privacy.s2.p1"] },
  { title: "privacy.s3.title", paragraphs: ["privacy.s3.p1"] },
  { title: "privacy.s4.title", paragraphs: ["privacy.s4.p1"] },
  { title: "privacy.s5.title", paragraphs: ["privacy.s5.p1"] },
  { title: "privacy.s6.title", paragraphs: ["privacy.s6.p1"] },
  { title: "privacy.s7.title", paragraphs: ["privacy.s7.p1"] },
];

function PrivacidadePage() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("privacy.back")}
        </Link>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="size-3.5 text-primary" />
          {t("privacy.badge")}
        </p>
        <h1 className="text-gradient-brand mt-5 pb-1 text-3xl font-bold tracking-tight sm:text-4xl">
          {t("privacy.title")}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">{t("privacy.intro")}</p>

        {SECTIONS.map((section) => (
          <Section key={section.title} title={t(section.title)}>
            {section.paragraphs.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </Section>
        ))}

        <div className="mt-10 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            {t("privacy.footer1")}{" "}
            <Link to="/faq" className="font-medium text-primary underline-offset-4 hover:underline">
              {t("privacy.footerFaq")}
            </Link>{" "}
            {t("privacy.footerOr")}{" "}
            <Link to="/termos" className="font-medium text-primary underline-offset-4 hover:underline">
              {t("privacy.footerTerms")}
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

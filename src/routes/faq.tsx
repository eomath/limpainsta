import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleHelp } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";

const TITLE = "Perguntas frequentes — Quem não te segue de volta?";
const DESCRIPTION =
  "Tire dúvidas sobre o analisador: privacidade, arquivos do Instagram, listas divididas acima de 10 mil seguidores, perfis desativados e mais.";

const FAQ_KEYS: { q: MessageKey; a: MessageKey }[] = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
  { q: "faq.q5", a: "faq.a5" },
  { q: "faq.q6", a: "faq.a6" },
  { q: "faq.q7", a: "faq.a7" },
  { q: "faq.q8", a: "faq.a8" },
  { q: "faq.q9", a: "faq.a9" },
  { q: "faq.q10", a: "faq.a10" },
  { q: "faq.q11", a: "faq.a11" },
  { q: "faq.q12", a: "faq.a12" },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://limpainsta.site/faq" },
    ],
    links: [{ rel: "canonical", href: "https://limpainsta.site/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("faq.back")}
        </Link>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <CircleHelp className="size-3.5 text-primary" />
          {t("faq.badge")}
        </p>
        <h1 className="text-gradient-brand mt-5 pb-1 text-3xl font-bold tracking-tight sm:text-4xl">
          {t("faq.title")}
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          {t("faq.subtitle")}
        </p>

        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {FAQ_KEYS.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`item-${index}`}
              className="rounded-xl border border-border bg-card px-4"
            >
              <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:no-underline">
                {t(item.q)}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                <p>{t(item.a)}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            {t("faq.footer1")}{" "}
            <Link
              to="/privacidade"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("faq.footerPrivacy")}
            </Link>{" "}
            {t("faq.footerOr")}{" "}
            <Link to="/termos" className="font-medium text-primary underline-offset-4 hover:underline">
              {t("faq.footerTerms")}
            </Link>
            {t("faq.footerOr2")}{" "}
            <Link to="/" className="font-medium text-primary underline-offset-4 hover:underline">
              {t("faq.footerBack")}
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

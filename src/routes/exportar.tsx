import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileArchive,
  FileJson,
  Instagram,
  Mail,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const TITLE = "Como exportar seus seguidores do Instagram";
const DESCRIPTION =
  "Passo a passo para baixar o arquivo oficial do Instagram com a lista completa de quem te segue e de quem você segue — sem limite e sem risco.";

export const Route = createFileRoute("/exportar")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ExportarPage,
});

type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Destaque opcional exibido dentro do passo. */
  tip?: string;
};

const STEPS: Step[] = [
  {
    icon: Smartphone,
    title: "Abra o Instagram no celular",
    text: "No app do Instagram, toque na sua foto de perfil no canto inferior direito para abrir o seu perfil.",
  },
  {
    icon: Settings,
    title: "Vá em Configurações",
    text: "Toque no menu ☰ no canto superior direito e depois em \"Central de Contas\" (ou \"Configurações e privacidade\").",
  },
  {
    icon: FileArchive,
    title: "Abra \"Exportar suas informações\"",
    text: "Na Central de Contas, toque em \"Suas informações e permissões\" → \"Exportar suas informações\" → \"Criar exportação\".",
  },
  {
    icon: Instagram,
    title: "Selecione o perfil e o destino",
    text: "Escolha o seu perfil do Instagram e depois toque em \"Exportar para o dispositivo\".",
  },
  {
    icon: FileJson,
    title: "Deixe marcado apenas \"Seguidores e seguindo\"",
    text: "Toque em \"Personalizar informações\", desmarque todas as opções que vierem marcadas e deixe somente \"Seguidores e seguindo\". Depois toque em salvar/voltar.",
  },
  {
    icon: Mail,
    title: "Escolha o período e exporte",
    text: "De volta à tela anterior, em \"Período\" escolha a data desejada. Mantenha o formato JSON e toque em \"Iniciar exportação\". O Instagram avisa por e-mail/notificação quando o arquivo estiver pronto (minutos, até 48h). Baixe o .zip.",
    tip: 'Recomendável: selecione "Desde o início" no período. Assim você recebe a lista completa, de todas as contas que te seguem e que você segue — escolhendo uma data mais recente, perfis antigos ficam de fora das listas.',
  },
  {
    icon: CheckCircle2,
    title: "Pronto! Você tem as duas listas completas",
    text: "Dentro da pasta \"followers_and_following\" estão os arquivos followers_1.json (quem te segue) e following.json (quem você segue) — completos, sem limite de quantidade.",
  },
];

function ExportarPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Voltar ao analisador
        </Link>

        <header className="mt-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" />
            Método oficial do Instagram — seguro e completo
          </span>
          <h1 className="text-gradient-brand mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Exporte suas listas do Instagram
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {DESCRIPTION}
          </p>
        </header>

        <ol className="mt-12 space-y-4">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="bg-gradient-brand flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <step.icon className="size-5 text-primary" />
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

        <section className="mt-10 rounded-xl border border-border bg-card p-6 text-center">
          <Instagram className="mx-auto size-8 text-primary" />
          <h2 className="mt-3 text-lg font-semibold text-foreground">
            Já baixou o arquivo?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Volte ao analisador e carregue os arquivos{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">followers_1.json</code> e{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">following.json</code>{" "}
            para descobrir quem não te segue de volta.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-brand shadow-elegant mt-5 px-8 text-base font-semibold text-primary-foreground"
          >
            <Link to="/">
              Analisar minhas listas <ArrowRight className="size-4" />
            </Link>
          </Button>
        </section>
      </div>
    </main>
  );
}

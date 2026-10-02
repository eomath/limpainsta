import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileArchive,
  FileJson,
  FolderDown,
  FolderOpen,
  FolderSearch,
  Globe,
  Instagram,
  Mail,
  MonitorSmartphone,
  Play,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StepList } from "@/components/StepList";
import type { Step } from "@/components/StepList";

const TITLE = "Como exportar seus seguidores do Instagram";
const DESCRIPTION =
  "Passo a passo para baixar o arquivo oficial do Instagram com a lista completa de quem te segue e de quem você segue — no computador ou no celular, sem limite e sem risco.";

/** Tutorial em vídeo (YouTube) mostrando o passo a passo no computador. */
const VIDEO_URL = "https://youtu.be/_lpim9MIhik?si=J7Tmn5u23YhSBOUB";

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

const DESKTOP_STEPS: Step[] = [
  {
    icon: Globe,
    title: "Abra instagram.com no navegador",
    text: "Entre em instagram.com e faça login na sua conta. No computador o caminho é o mesmo do celular, só que dá pra ver e clicar em tudo com calma.",
  },
  {
    icon: Settings,
    title: "Vá em Configurações",
    text: "Clique em \"Mais\" (☰) no canto inferior esquerdo e depois em \"Configurações\". Em seguida clique em \"Central de Contas\" (Meta).",
  },
  {
    icon: FileArchive,
    title: "Abra \"Baixar suas informações\"",
    text: "Na Central de Contas, clique em \"Suas informações e permissões\" → \"Baixar suas informações\" → \"Criar exportação\".",
  },
  {
    icon: Instagram,
    title: "Selecione o perfil e o destino",
    text: "Escolha o seu perfil do Instagram e marque \"Baixar no dispositivo\" — assim o arquivo fica disponível para download no mesmo navegador.",
  },
  {
    icon: FileJson,
    title: "Deixe marcado apenas \"Seguidores e seguindo\"",
    text: "Clique em \"Personalizar informações\", desmarque todas as opções que vierem marcadas e deixe somente \"Seguidores e seguindo\". Depois salve e volte.",
  },
  {
    icon: Mail,
    title: "Escolha o período e comece a exportação",
    text: "De volta à tela anterior, em \"Período\" escolha a data desejada. Mantenha o formato JSON e clique em \"Iniciar exportação\".",
    tip: 'Recomendável: selecione "Desde o início" no período. Assim você recebe a lista completa, de todas as contas que te seguem e que você segue — escolhendo uma data mais recente, perfis antigos ficam de fora das listas.',
  },
  {
    icon: Download,
    title: "Baixe o .zip quando estiver pronto",
    text: "O Instagram avisa por e-mail/notificação (em minutos, até 48h). No computador o download aparece na própria tela de exportação — é só clicar e já dá pra arrastar os arquivos para o analisador.",
  },
];

const MOBILE_STEPS: Step[] = [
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
];

const ZIP_STEPS: Step[] = [
  {
    icon: FolderDown,
    title: "Encontre o .zip baixado",
    text: "No computador, ele costuma estar na pasta \"Downloads\" (nome parecido com \"instagram-seuusuario-data.zip\"). No celular, procure no app \"Arquivos\" ou \"Meus Arquivos\", na pasta de downloads.",
  },
  {
    icon: FolderOpen,
    title: "Extraia o .zip",
    text: "No Windows: clique com o botão direito no arquivo → \"Extrair tudo...\" → \"Extrair\". No Mac: dê dois cliques no .zip e a pasta aparece do lado. No celular: toque no .zip e escolha \"Extrair\" ou \"Descompactar\".",
  },
  {
    icon: FolderSearch,
    title: "Abra as pastas até chegar nos arquivos",
    text: "Dentro da pasta extraída, abra a pasta \"connections\" e depois \"followers_and_following\" (em alguns arquivos o caminho já começa direto em \"followers_and_following\").",
  },
  {
    icon: FileJson,
    title: "Pegue os dois arquivos .json",
    text: "Lá dentro estão followers_1.json (quem te segue) e following.json (quem você segue). São esses dois que você carrega no analisador — se houver followers_2.json, followers_3.json etc., pode carregar todos.",
    tip: "Não consegue abrir o .json para conferir? Normal — esses arquivos não abrem como texto comum. Não precisa abrir: é só carregar direto no analisador.",
  },
];

const FINAL_STEP: Step = {
  icon: CheckCircle2,
  title: "Pronto! Você tem as duas listas completas",
  text: "Dentro da pasta \"followers_and_following\" estão os arquivos followers_1.json (quem te segue) e following.json (quem você segue) — completos, sem limite de quantidade.",
};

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

        <Tabs defaultValue="computador" className="mt-12">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="computador" className="gap-2">
              <MonitorSmartphone className="size-4" />
              No computador
            </TabsTrigger>
            <TabsTrigger value="celular" className="gap-2">
              <Smartphone className="size-4" />
              No celular
            </TabsTrigger>
          </TabsList>

          <TabsContent value="computador" className="mt-6 space-y-4">
            <div className="rounded-xl border border-primary/40 bg-card p-5 text-center sm:p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Prefere ver antes de fazer? Gravei um tutorial completo mostrando cada tela no
                computador, do início ao arquivo baixado.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-gradient-brand shadow-elegant mt-4 px-7 text-base font-semibold text-primary-foreground"
              >
                <a
                  href={VIDEO_URL}
                  target="_blank"
                  rel="noopener noreferrer external"
                  aria-label="Assistir ao tutorial em vídeo no YouTube (abre em nova aba)"
                >
                  <Play className="size-4" />
                  Assistir ao tutorial no YouTube
                </a>
              </Button>
            </div>
            <p className="flex gap-2 rounded-xl border border-primary/30 bg-card p-4 text-sm leading-relaxed text-foreground">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                <strong className="font-semibold">Recomendado:</strong> fazer pelo computador é
                até melhor — a tela é maior, você confere cada opção com calma e o arquivo já cai
                direto no seu PC, pronto para ser enviado aqui.
              </span>
            </p>
            <StepList steps={DESKTOP_STEPS} label="passos para exportar no computador" />
          </TabsContent>

          <TabsContent value="celular" className="mt-6">
            <StepList steps={MOBILE_STEPS} label="passos para exportar no celular" />
          </TabsContent>
        </Tabs>

        <div className="mt-4">
          <StepList steps={[FINAL_STEP]} label="resultado da exportação" numbered={false} />
        </div>

        <section className="mt-12">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground">
            Já baixou o .zip? Veja como chegar nos arquivos
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
            O Instagram manda tudo dentro de um arquivo compactado. Siga estes passos para
            extrair e encontrar os arquivos <code className="rounded bg-muted px-1.5 py-0.5 text-xs">.json</code> das listas.
          </p>
          <div className="mt-6">
            <StepList steps={ZIP_STEPS} label="passos para extrair o arquivo baixado" />
          </div>
        </section>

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

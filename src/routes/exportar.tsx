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
import { useLanguage } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";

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

type StepKey = { title: MessageKey; text: MessageKey; tip?: MessageKey };

const DESKTOP_STEP_KEYS: (StepKey & { icon: Step["icon"] })[] = [
  { icon: Globe, title: "export.d1.title", text: "export.d1.text" },
  { icon: Settings, title: "export.d2.title", text: "export.d2.text" },
  { icon: FileArchive, title: "export.d3.title", text: "export.d3.text" },
  { icon: Instagram, title: "export.d4.title", text: "export.d4.text" },
  { icon: FileJson, title: "export.d5.title", text: "export.d5.text" },
  { icon: Mail, title: "export.d6.title", text: "export.d6.text", tip: "export.d6.tip" },
  { icon: Download, title: "export.d7.title", text: "export.d7.text" },
];

const MOBILE_STEP_KEYS: (StepKey & { icon: Step["icon"] })[] = [
  { icon: Smartphone, title: "export.m1.title", text: "export.m1.text" },
  { icon: Settings, title: "export.m2.title", text: "export.m2.text" },
  { icon: FileArchive, title: "export.m3.title", text: "export.m3.text" },
  { icon: Instagram, title: "export.m4.title", text: "export.m4.text" },
  { icon: FileJson, title: "export.m5.title", text: "export.m5.text" },
  { icon: Mail, title: "export.m6.title", text: "export.m6.text", tip: "export.m6.tip" },
];

const ZIP_STEP_KEYS: (StepKey & { icon: Step["icon"] })[] = [
  { icon: FolderDown, title: "export.z1.title", text: "export.z1.text" },
  { icon: FolderOpen, title: "export.z2.title", text: "export.z2.text" },
  { icon: FolderSearch, title: "export.z3.title", text: "export.z3.text" },
  { icon: FileJson, title: "export.z4.title", text: "export.z4.text", tip: "export.z4.tip" },
];

function ExportarPage() {
  const { t } = useLanguage();

  const toSteps = (keys: (StepKey & { icon: Step["icon"] })[]): Step[] =>
    keys.map((k) => ({
      icon: k.icon,
      title: t(k.title),
      text: t(k.text),
      ...(k.tip ? { tip: t(k.tip) } : {}),
    }));

  const finalStep: Step = {
    icon: CheckCircle2,
    title: t("export.final.title"),
    text: t("export.final.text"),
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> {t("export.back")}
        </Link>

        <header className="mt-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" />
            {t("export.badge")}
          </span>
          <h1 className="text-gradient-brand mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {t("export.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t("export.description")}
          </p>
        </header>

        <Tabs defaultValue="computador" className="mt-12">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="computador" className="gap-2">
              <MonitorSmartphone className="size-4" />
              {t("export.tabDesktop")}
            </TabsTrigger>
            <TabsTrigger value="celular" className="gap-2">
              <Smartphone className="size-4" />
              {t("export.tabMobile")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="computador" className="mt-6 space-y-4">
            <div className="rounded-xl border border-primary/40 bg-card p-5 text-center sm:p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t("export.videoText")}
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
                  aria-label={t("export.videoAria")}
                >
                  <Play className="size-4" />
                  {t("export.videoButton")}
                </a>
              </Button>
            </div>
            <p className="flex gap-2 rounded-xl border border-primary/30 bg-card p-4 text-sm leading-relaxed text-foreground">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                <strong className="font-semibold">{t("export.recommendedLabel")}</strong>{" "}
                {t("export.recommended")}
              </span>
            </p>
            <StepList steps={toSteps(DESKTOP_STEP_KEYS)} label={t("export.stepsDesktopAria")} />
          </TabsContent>

          <TabsContent value="celular" className="mt-6">
            <StepList steps={toSteps(MOBILE_STEP_KEYS)} label={t("export.stepsMobileAria")} />
          </TabsContent>
        </Tabs>

        <div className="mt-4">
          <StepList steps={[finalStep]} label={t("export.finalAria")} numbered={false} />
        </div>

        <section className="mt-12">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground">
            {t("export.zipSectionTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
            {t("export.zipSectionText")}
          </p>
          <div className="mt-6">
            <StepList steps={toSteps(ZIP_STEP_KEYS)} label={t("export.zipStepsAria")} />
          </div>
        </section>

        <section className="mt-10 rounded-xl border border-border bg-card p-6 text-center">
          <Instagram className="mx-auto size-8 text-primary" />
          <h2 className="mt-3 text-lg font-semibold text-foreground">
            {t("export.ctaTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {t("export.ctaText1")}{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">followers_1.json</code>{" "}
            {t("export.ctaText2")}{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">following.json</code>{" "}
            {t("export.ctaText3")}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-brand shadow-elegant mt-5 px-8 text-base font-semibold text-primary-foreground"
          >
            <Link to="/">
              {t("export.ctaButton")} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </section>
      </div>
    </main>
  );
}

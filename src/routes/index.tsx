import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Download,
  FileText,
  Info,
  Instagram,
  Loader2,
  Upload,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { StatBadge } from "@/components/StatBadge";
import { ResultsList } from "@/components/ResultsList";
import { AnalyzingPanel } from "@/components/AnalyzingPanel";
import { ZipDropZone } from "@/components/ZipDropZone";
import { useLanguage } from "@/lib/i18n";
import { useDeactivated } from "@/hooks/use-deactivated";
import {
  downloadUsernames,
  extractUsernamesFromFile,
  extractUsernamesFromZip,
  findNotFollowingBack,
  isZipFile,
  parseUsernames,
} from "@/lib/instagram";

const TITLE = "Analisador de Seguidores do Instagram";
const DESCRIPTION =
  "Cole suas listas de seguidores e de quem você segue para descobrir, no seu próprio navegador, quem não te segue de volta.";

/** Paths inside the Instagram export ZIP holding each list. */
const FOLLOWERS_ZIP = /(^|\/)followers_\d+\.(json|html?)$/i;
const FOLLOWING_ZIP = /(^|\/)following\.(json|html?)$/i;

/** Shortest time the loading animation stays on screen, so it never just flashes. */
const MIN_ANALYSIS_MS = 2600;
/** Delay that lets the browser paint the loading animation before computing. */
const PAINT_DELAY_MS = 50;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, locale } = useLanguage();
  const { marked: deactivatedSet, toggle: toggleDeactivated } = useDeactivated();
  const [followersRaw, setFollowersRaw] = useState("");
  const [followingRaw, setFollowingRaw] = useState("");
  const [result, setResult] = useState<{
    followers: string[];
    following: string[];
    notBack: string[];
  } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const timers = useRef<number[]>([]);

  const previewFollowers = useMemo(() => parseUsernames(followersRaw), [followersRaw]);
  const previewFollowing = useMemo(() => parseUsernames(followingRaw), [followingRaw]);
  const canAnalyze = previewFollowers.length > 0 && previewFollowing.length > 0;

  // Drop any scheduled step if the user leaves the page mid-analysis.
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const handleAnalyze = () => {
    if (!canAnalyze) return;
    setResult(null);
    setAnalyzing(true);
    const startedAt = Date.now();

    // Yield a frame so the loading animation actually paints before the
    // (synchronous) comparison blocks the thread.
    const paintId = window.setTimeout(() => {
      const followers = previewFollowers;
      const following = previewFollowing;
      const notBack = findNotFollowingBack(followers, following);
      const hold = Math.max(0, MIN_ANALYSIS_MS - (Date.now() - startedAt));
      const doneId = window.setTimeout(() => {
        setResult({ followers, following, notBack });
        setAnalyzing(false);
      }, hold);
      timers.current.push(doneId);
    }, PAINT_DELAY_MS);
    timers.current.push(paintId);
  };

  const handleReset = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setFollowersRaw("");
    setFollowingRaw("");
    setResult(null);
    setAnalyzing(false);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <header className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Instagram className="size-3.5 text-primary" />
            {t("home.badge")}
          </span>
          <h1 className="text-gradient-brand mt-5 pb-1 text-4xl leading-[1.15] font-bold tracking-tight sm:text-5xl">
            {t("home.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t("home.description")}
          </p>
          <Link
            to="/exportar"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("home.exportLink")}
          </Link>
          <Link
            to="/pedidos"
            className="mt-2 block text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("home.requestsLink")}
          </Link>
        </header>

        <Alert className="mt-2 border-primary/30 bg-card">
          <AlertTriangle className="size-4 text-primary" />
          <AlertTitle className="text-foreground">{t("home.alertTitle")}</AlertTitle>
          <AlertDescription className="text-muted-foreground">
            {t("home.alertBody1")}{" "}
            <strong className="font-medium text-foreground">followers_1.json</strong>{" "}
            {t("home.alertFor")} "{t("home.alertFollowers")}" {t("home.alertFor")}{" "}
            <strong className="font-medium text-foreground">following.json</strong>{" "}
            {t("home.alertFor")} "{t("home.alertFollowing")}". {t("home.alertBody2")}{" "}
            <strong className="font-medium text-foreground">followers_2.json</strong>,{" "}
            <strong className="font-medium text-foreground">followers_3.json</strong>…{" "}
            {t("home.alertBody3")}{" "}
            <Link to="/exportar" className="font-medium text-primary underline-offset-4 hover:underline">
              {t("home.alertLink")}
            </Link>
          </AlertDescription>
        </Alert>

        <ZipDropZone
          followersPattern={FOLLOWERS_ZIP}
          followingPattern={FOLLOWING_ZIP}
          onLoaded={(followers, following) => {
            setResult(null);
            if (followers.trim()) setFollowersRaw(followers);
            if (following.trim()) setFollowingRaw(following);
          }}
        />

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {t("home.orSeparate")}
        </p>

        <section className="mt-4 grid gap-4 md:grid-cols-2">
          <ListInput
            label={t("home.followersLabel")}
            fileName={t("home.followersFile")}
            hint={t("home.followersHint")}
            icon={Users}
            value={followersRaw}
            count={previewFollowers.length}
            zipPattern={FOLLOWERS_ZIP}
            onChange={setFollowersRaw}
            onExport={() => downloadUsernames(previewFollowers, "seguidores.txt")}
          />
          <ListInput
            label={t("home.followingLabel")}
            fileName={t("home.followingFile")}
            icon={UserPlus}
            value={followingRaw}
            count={previewFollowing.length}
            zipPattern={FOLLOWING_ZIP}
            onChange={setFollowingRaw}
            onExport={() => downloadUsernames(previewFollowing, "seguindo.txt")}
          />
        </section>

        <div className="mt-8 flex flex-col items-center gap-3">
          <Button
            size="lg"
            onClick={handleAnalyze}
            disabled={!canAnalyze || analyzing}
            className="bg-gradient-brand shadow-elegant w-full px-8 text-base font-semibold text-primary-foreground sm:w-auto"
          >
            {analyzing ? (
              <>
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> {t("home.analyzing")}
              </>
            ) : (
              t("home.analyze")
            )}
          </Button>
          <p className="text-xs text-muted-foreground">
            {canAnalyze ? t("home.readyHint") : t("home.pasteHint")}
          </p>
        </div>

        {analyzing && (
          <div className="mt-10">
            <AnalyzingPanel
              followers={previewFollowers.length}
              following={previewFollowing.length}
            />
          </div>
        )}

        {result && (
          <section className="mt-12" aria-live="polite">
            <Separator className="mb-10" />
            <div className="grid gap-3 sm:grid-cols-3">
              <StatBadge label={t("home.statFollowers")} value={result.followers.length} icon={Users} />
              <StatBadge label={t("home.statFollowing")} value={result.following.length} icon={UserPlus} />
              <StatBadge
                label={t("home.statNotBack")}
                value={result.notBack.length}
                icon={UserMinus}
                tone="primary"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-foreground">{t("home.resultsTitle")}</h2>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadUsernames(result.notBack.filter((u) => !deactivatedSet.has(u)), "nao-seguidores.txt")}
                  disabled={result.notBack.length === 0}
                >
                  <Download className="size-4" /> {t("home.exportNotBack")}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadUsernames(result.followers, "seguidores.txt")}
                >
                  <Download className="size-4" /> {t("home.statFollowers")}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadUsernames(result.following, "seguindo.txt")}
                >
                  <Download className="size-4" /> {t("home.statFollowing")}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleReset}>
                  {t("home.clearAll")}
                </Button>
              </div>
            </div>

            <div className="mt-5">
              <ResultsList
                usernames={result.notBack}
                deactivated={deactivatedSet}
                onToggleDeactivated={toggleDeactivated}
                notice={
                  <Alert className="border-primary/30 bg-card">
                    <Info className="size-4 text-primary" />
                    <AlertTitle className="text-foreground">{t("home.deactivatedTitle")}</AlertTitle>
                    <AlertDescription className="text-muted-foreground">
                      {t("home.deactivatedBody1")}{" "}
                      <strong className="text-foreground">{t("home.deactivatedQuote")}</strong>
                      {t("home.deactivatedBody2")}
                    </AlertDescription>
                  </Alert>
                }
              />
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

interface ListInputProps {
  label: string;
  fileName: string;
  hint?: string;
  icon: typeof Users;
  value: string;
  count: number;
  zipPattern: RegExp;
  onChange: (value: string) => void;
  onExport: () => void;
}

function ListInput({
  label,
  fileName,
  hint,
  icon: Icon,
  value,
  count,
  zipPattern,
  onChange,
  onExport,
}: ListInputProps) {
  const { t, locale } = useLanguage();
  const id = `list-${label.replace(/\s+/g, "-").toLowerCase()}`;
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [dragging, setDragging] = useState(false);

  const processFiles = async (files: File[]) => {
    if (files.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const parts = await Promise.all(
        files.map(async (f) =>
          (await isZipFile(f)) ? extractUsernamesFromZip(f, zipPattern) : extractUsernamesFromFile(f),
        ),
      );
      const merged = parts.filter(Boolean).join("\n");
      if (!merged.trim()) {
        setError(t("home.noProfiles"));
        return;
      }
      onChange(value.trim() ? `${value}\n${merged}` : merged);
    } catch {
      setError(t("home.readError"));
    } finally {
      setLoading(false);
    }
  };

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = ""; // allow re-selecting the same file
    void processFiles(files);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void processFiles(Array.from(event.dataTransfer.files));
  };

  return (
    <div
      className={`shadow-card rounded-xl border bg-card p-4 transition-colors ${
        dragging ? "border-primary ring-2 ring-primary/40" : "border-border"
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Icon className="size-4 text-primary" />
          {label}
        </label>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground tabular-nums">
          {count.toLocaleString(locale)} @
        </span>
      </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <FileText className="size-3.5 text-primary" />
          {t("home.instagramFile")} <code className="font-mono text-foreground">{fileName}</code>
        </p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        <Textarea
          id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t("home.pastePlaceholder")}
        className="mt-3 min-h-56 resize-y font-mono text-xs"
      />
      <p className="mt-2 text-xs text-muted-foreground">
        {t("home.dragTip")}
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <input
          ref={fileRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFiles}
          aria-label={`${t("home.loadFile")}: ${label}`}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => fileRef.current?.click()}
          disabled={loading}
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
          {t("home.loadFile")}
        </Button>
        <Button variant="outline" size="sm" onClick={onExport} disabled={count === 0}>
          <Download className="size-4" /> {t("home.exportList")}
        </Button>
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}

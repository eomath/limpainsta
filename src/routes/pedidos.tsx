import { useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, Loader2, Send, Upload, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ResultsList } from "@/components/ResultsList";
import { StatBadge } from "@/components/StatBadge";
import { ZipDropZone } from "@/components/ZipDropZone";
import {
  downloadUsernames,
  extractUsernamesFromFile,
  extractUsernamesFromZip,
  isZipFile,
  parseUsernames,
} from "@/lib/instagram";

/** Files inside the Instagram export that hold sent follow requests. */
const REQUESTS_FILE_RE = /(pending_follow_requests|recent_follow_requests|follow_requests_sent)/i;

const TITLE = "Pedidos para seguir pendentes no Instagram";
const DESCRIPTION =
  "Carregue o arquivo de pedidos para seguir do Instagram e abra cada perfil que ainda não aceitou sua solicitação.";

export const Route = createFileRoute("/pedidos")({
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
  component: PedidosPage,
});

function PedidosPage() {
  const [raw, setRaw] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const usernames = useMemo(() => parseUsernames(raw), [raw]);

  const [dragging, setDragging] = useState(false);

  const processFiles = async (files: File[]) => {
    if (files.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const parts = await Promise.all(
        files.map(async (f) =>
          (await isZipFile(f)) ? extractUsernamesFromZip(f, REQUESTS_FILE_RE) : extractUsernamesFromFile(f),
        ),
      );
      const merged = parts.filter(Boolean).join("\n");
      if (!merged.trim()) {
        setError(
          "Nenhum pedido encontrado. Use o arquivo pending_follow_requests (ou recent_follow_requests) da pasta \"Seguidores e seguindo\", ou o .zip inteiro do Instagram.",
        );
        return;
      }
      setRaw((prev) => (prev.trim() ? `${prev}\n${merged}` : merged));
    } catch {
      setError("Não foi possível ler o arquivo.");
    } finally {
      setLoading(false);
    }
  };

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    void processFiles(files);
  };

  const handleDrop = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    setDragging(false);
    void processFiles(Array.from(event.dataTransfer.files));
  };

  const handleZipRequests = (requests: string) => {
    setError(null);
    setRaw((prev) => (prev.trim() ? `${prev}\n${requests}` : requests));
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Voltar ao analisador
        </Link>

        <header className="mt-6 text-center">
          <h1 className="text-gradient-brand text-4xl font-bold tracking-tight sm:text-5xl">
            Pedidos para seguir
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {DESCRIPTION}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-xs text-muted-foreground">
            No arquivo baixado do Instagram, procure em "Seguidores e seguindo" o arquivo{" "}
            <code className="rounded bg-secondary px-1">pending_follow_requests.json</code> (ou{" "}
            <code className="rounded bg-secondary px-1">recent_follow_requests.json</code>).{" "}
            <Link to="/exportar" className="text-primary underline-offset-4 hover:underline">
              Como baixar →
            </Link>
          </p>
        </header>

        <ZipDropZone
          mode="requests"
          requestsPattern={REQUESTS_FILE_RE}
          onRequestLoaded={handleZipRequests}
        />

        <section
          className={`shadow-card mt-10 rounded-xl border bg-card p-4 transition-colors ${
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
            <label htmlFor="pedidos" className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Send className="size-4 text-primary" /> Pedidos enviados
            </label>
            <span className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground tabular-nums">
              {usernames.length.toLocaleString("pt-BR")}{" "}
              {usernames.length === 1 ? "pedido" : "pedidos"}
            </span>
          </div>
          <Textarea
            id="pedidos"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="Arraste o arquivo para cá, carregue ou cole a lista de pedidos…"
            className="mt-3 min-h-40 resize-y font-mono text-xs"
          />
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <input
              ref={fileRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFiles}
              aria-label="Carregar arquivo de pedidos"
            />
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()} disabled={loading}>
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
              Carregar arquivo
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => downloadUsernames(usernames, "pedidos.txt")}
              disabled={usernames.length === 0}
            >
              <Download className="size-4" /> Exportar lista
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setRaw("")} disabled={!raw}>
              Limpar
            </Button>
          </div>
          {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
        </section>

        {usernames.length > 0 && (
          <section className="mt-10" aria-live="polite">
            <div className="mb-6 grid gap-3 sm:grid-cols-2">
              <StatBadge
                label="Pedidos para seguir pendentes"
                value={usernames.length}
                icon={Send}
                tone="primary"
              />
              <StatBadge
                label="Perfis únicos na lista"
                value={new Set(usernames).size}
                icon={Users}
                tone="accent"
              />
            </div>
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              Perfis com pedido pendente
              <span className="ml-2 rounded-full bg-secondary px-2.5 py-1 align-middle text-xs font-normal text-muted-foreground tabular-nums">
                {usernames.length.toLocaleString("pt-BR")}
              </span>
            </h2>
            <ResultsList usernames={usernames} />
          </section>
        )}
      </div>
    </main>
  );
}

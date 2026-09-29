import { useRef, useState } from "react";
import { FileArchive, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractUsernamesFromZip, isZipFile, parseUsernames } from "@/lib/instagram";

export interface ZipDropZoneProps {
  /** Mode "followers": fills both lists (home). Mode "requests": extracts pending follow requests (/pedidos). */
  mode?: "followers" | "requests";
  followersPattern?: RegExp;
  followingPattern?: RegExp;
  onLoaded?: (followers: string, following: string) => void;
  requestsPattern?: RegExp;
  onRequestLoaded?: (requests: string) => void;
}

const isRequestsMode = (p: ZipDropZoneProps): p is ZipDropZoneProps & { requestsPattern: RegExp; onRequestLoaded: (r: string) => void } =>
  p.mode === "requests" && !!p.requestsPattern && !!p.onRequestLoaded;

/** Accepts the whole Instagram export ZIP: fills both lists at once (home) or extracts follow requests (/pedidos). */
export function ZipDropZone(props: ZipDropZoneProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const process = async (file: File | undefined) => {
    if (!file) return;
    setLoading(true);
    setMessage(null);
    try {
      if (!(await isZipFile(file))) {
        setMessage({ ok: false, text: "Esse arquivo não é um .zip. Envie o ZIP baixado do Instagram." });
        return;
      }
      if (isRequestsMode(props)) {
        const requests = await extractUsernamesFromZip(file, props.requestsPattern);
        if (!requests.trim()) {
          setMessage({
            ok: false,
            text: "Não achamos pedidos nesse ZIP. Confira se o ZIP contém pending_follow_requests (exporte “Seguidores e seguindo”).",
          });
          return;
        }
        props.onRequestLoaded(requests);
        const n = parseUsernames(requests).length.toLocaleString("pt-BR");
        setMessage({ ok: true, text: `Pronto! ${n} ${parseUsernames(requests).length === 1 ? "pedido" : "pedidos"} carregados.` });
        return;
      }
      const [followers, following] = await Promise.all([
        extractUsernamesFromZip(file, props.followersPattern!),
        extractUsernamesFromZip(file, props.followingPattern!),
      ]);
      if (!followers.trim() && !following.trim()) {
        setMessage({
          ok: false,
          text: "Não achamos seguidores nem seguindo nesse ZIP. Confira se exportou “Seguidores e seguindo”.",
        });
        return;
      }
      props.onLoaded!(followers, following);
      const a = parseUsernames(followers).length.toLocaleString("pt-BR");
      const b = parseUsernames(following).length.toLocaleString("pt-BR");
      setMessage({ ok: true, text: `Pronto! ${a} seguidores e ${b} seguindo carregados.` });
    } catch {
      setMessage({ ok: false, text: "Não foi possível abrir o ZIP." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`mt-6 rounded-xl border-2 border-dashed bg-card p-6 text-center transition-colors ${
        dragging ? "border-primary ring-2 ring-primary/40" : "border-primary/40"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        void process(e.dataTransfer.files[0]);
      }}
    >
      <FileArchive className="mx-auto size-8 text-primary" aria-hidden />
      <p className="mt-2 text-sm font-medium text-foreground">
        {isRequestsMode(props)
          ? "Jeito mais fácil: envie o arquivo .zip do Instagram"
          : "Jeito mais fácil: envie o arquivo .zip do Instagram"}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        {isRequestsMode(props)
          ? "Não precisa abrir as pastas — encontramos seus pedidos para seguir sozinhos. Arraste aqui ou clique."
          : "Não precisa abrir as pastas — encontramos seguidores e seguindo sozinhos. Arraste aqui ou clique."}
      </p>
      <input
        ref={ref}
        type="file"
        className="hidden"
        aria-label={isRequestsMode(props) ? "Enviar ZIP do Instagram para pedidos" : "Enviar ZIP do Instagram"}
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          void process(f);
        }}
      />
      <Button className="mt-4" onClick={() => ref.current?.click()} disabled={loading}>
        {loading ? <Loader2 className="size-4 animate-spin" /> : <FileArchive className="size-4" />}
        {loading ? "Abrindo ZIP…" : "Enviar ZIP"}
      </Button>
      {message && (
        <p className={`mt-3 text-xs ${message.ok ? "text-primary" : "text-destructive"}`}>{message.text}</p>
      )}
    </div>
  );
}

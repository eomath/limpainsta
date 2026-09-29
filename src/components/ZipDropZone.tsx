import { useRef, useState } from "react";
import { FileArchive, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractUsernamesFromZip, isZipFile, parseUsernames } from "@/lib/instagram";

export interface ZipDropZoneProps {
  followersPattern: RegExp;
  followingPattern: RegExp;
  onLoaded: (followers: string, following: string) => void;
}

/** Accepts the whole Instagram export ZIP and fills both lists at once. */
export function ZipDropZone({ followersPattern, followingPattern, onLoaded }: ZipDropZoneProps) {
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
      const [followers, following] = await Promise.all([
        extractUsernamesFromZip(file, followersPattern),
        extractUsernamesFromZip(file, followingPattern),
      ]);
      if (!followers.trim() && !following.trim()) {
        setMessage({
          ok: false,
          text: "Não achamos seguidores nem seguindo nesse ZIP. Confira se exportou “Seguidores e seguindo”.",
        });
        return;
      }
      onLoaded(followers, following);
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
        Jeito mais fácil: envie o arquivo .zip do Instagram
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Não precisa abrir as pastas — encontramos seguidores e seguindo sozinhos. Arraste aqui ou clique.
      </p>
      <input
        ref={ref}
        type="file"
        className="hidden"
        aria-label="Enviar ZIP do Instagram"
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

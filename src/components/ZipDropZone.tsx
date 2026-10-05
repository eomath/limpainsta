import { useRef, useState } from "react";
import { FileArchive, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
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
  const { t, locale } = useLanguage();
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
        setMessage({ ok: false, text: t("zip.notZip") });
        return;
      }
      if (isRequestsMode(props)) {
        const requests = await extractUsernamesFromZip(file, props.requestsPattern);
        if (!requests.trim()) {
          setMessage({ ok: false, text: t("zip.noRequests") });
          return;
        }
        props.onRequestLoaded(requests);
        const count = parseUsernames(requests).length;
        const n = count.toLocaleString(locale);
        setMessage({
          ok: true,
          text: `${t("zip.doneRequests1")} ${n} ${count === 1 ? t("zip.doneRequests2") : t("zip.doneRequests2Plural")}`,
        });
        return;
      }
      const [followers, following] = await Promise.all([
        extractUsernamesFromZip(file, props.followersPattern!),
        extractUsernamesFromZip(file, props.followingPattern!),
      ]);
      if (!followers.trim() && !following.trim()) {
        setMessage({ ok: false, text: t("zip.noLists") });
        return;
      }
      props.onLoaded!(followers, following);
      const a = parseUsernames(followers).length.toLocaleString(locale);
      const b = parseUsernames(following).length.toLocaleString(locale);
      setMessage({
        ok: true,
        text: `${t("zip.doneLists1")} ${a} ${t("zip.doneLists2")} ${b} ${t("zip.doneLists3")}`,
      });
    } catch {
      setMessage({ ok: false, text: t("zip.openError") });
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
        {t("zip.title")}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        {isRequestsMode(props) ? t("zip.hintRequests") : t("zip.hintFollowers")}
      </p>
      <input
        ref={ref}
        type="file"
        className="hidden"
        aria-label={isRequestsMode(props) ? t("zip.ariaRequests") : t("zip.ariaFollowers")}
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          void process(f);
        }}
      />
      <Button className="mt-4" onClick={() => ref.current?.click()} disabled={loading}>
        {loading ? <Loader2 className="size-4 animate-spin" /> : <FileArchive className="size-4" />}
        {loading ? t("zip.opening") : t("zip.button")}
      </Button>
      {message && (
        <p className={`mt-3 text-xs ${message.ok ? "text-primary" : "text-destructive"}`}>{message.text}</p>
      )}
    </div>
  );
}

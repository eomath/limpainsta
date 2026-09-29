/**
 * Utilities for parsing raw pasted Instagram data into clean username lists.
 * Everything runs client-side so very large lists stay fast.
 */


/** Words commonly pasted along with follower lists that are not usernames. */
const NOISE = new Set([
  "seguir",
  "seguindo",
  "segue",
  "seguidores",
  "solicitado",
  "remover",
  "mensagem",
  "follow",
  "following",
  "followers",
  "requested",
  "message",
  "remove",
  "verified",
  "verificado",
  "sugestoes",
  "sugestões",
  "para",
  "voce",
  "você",
  "you",
]);

const VALID_USERNAME = /^[a-z0-9._]{1,30}$/;
const PROFILE_PIC_RE = /(?:foto do perfil de|profile picture of)\s+@?([a-zA-Z0-9._]{1,30})|@?([a-zA-Z0-9._]{1,30})'s profile picture/i;
const URL_RE = /instagram\.com\/(?:_u\/)?([a-zA-Z0-9._]{1,30})/gi;

/**
 * Normalizes a candidate and returns it if it is a plausible username.
 * `trusted` candidates (explicit @, URLs, export files) skip the noise-word
 * filter, since real accounts can be named "para", "you", etc.
 */
function normalize(raw: string | undefined, trusted = false): string | null {
  if (!raw) return null;
  const c = raw.toLowerCase().replace(/^\.+|\.+$/g, "");
  if (c.length < 1 || !VALID_USERNAME.test(c)) return null;
  if (!trusted && (c.length < 2 || /^\d+$/.test(c) || NOISE.has(c))) return null;
  return c;
}

/**
 * Extracts Instagram usernames from pasted text.
 * Instagram copies show a username line followed by a display-name line
 * ("João Silva"). Only whole lines that look like a username are kept:
 * a single token, no spaces and no uppercase (Instagram usernames are always
 * lowercase) unless explicitly prefixed with "@". Profile URLs and
 * "Foto do perfil de X" lines are also recognized.
 */
export function parseUsernames(raw: string): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  const add = (v: string | undefined, trusted = false) => {
    const n = normalize(v, trusted);
    if (n && !seen.has(n)) {
      seen.add(n);
      out.push(n);
    }
  };

  const lines = raw
    .split(/\r?\n|,|;|\t/)
    .map((l) => l.trim().replace(/\s*[·•]\s*(seguir|follow|verificado|verified).*$/i, ""))
    .filter((l) => l && !/^[·•]$/.test(l) && (l.startsWith("@") || !NOISE.has(l.toLowerCase())));

  // 1) Most reliable signals: profile URLs, "Foto do perfil de X" and
  //    explicit "@user" lines (also produced when loading export files).
  //    When present, display-name lines are ignored.
  let strong = false;
  for (const line of lines) {
    const urls = [...line.matchAll(URL_RE)];
    if (urls.length) {
      strong = true;
      urls.forEach((m) => add(m[1], true));
      continue;
    }
    const pic = line.match(PROFILE_PIC_RE);
    if (pic) {
      strong = true;
      add(pic[1] ?? pic[2], true);
      continue;
    }
    if (/^@[a-zA-Z0-9._]{1,30}$/.test(line)) {
      strong = true;
      add(line.slice(1), true);
    }
  }
  if (strong) return out;

  // 2) Plain pasted text. Instagram copies as "username" followed by the
  //    display name. Detect that paired layout: if most username lines are
  //    followed by a line that is clearly a display name (spaces/uppercase),
  //    then the line after each username is a display name and must be
  //    skipped even when it looks like a lowercase single word ("maria").
  const isUserLine = (l: string) =>
    !/\s/.test(l) && (l.startsWith("@") || l === l.toLowerCase()) && normalize(l.replace(/^@/, "")) !== null;
  let userLines = 0;
  let pairedHits = 0;
  for (let i = 0; i < lines.length; i++) {
    const cur = lines[i]!;
    if (!isUserLine(cur)) continue;
    userLines++;
    const next = lines[i + 1];
    if (next && !isUserLine(next)) pairedHits++;
  }
  const paired = userLines > 0 && pairedHits / userLines >= 0.5;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (/\s/.test(line)) {
      for (const m of line.matchAll(/@([a-zA-Z0-9._]{1,30})/g)) add(m[1]);
      continue;
    }
    if (!isUserLine(line)) continue;
    add(line.replace(/^@/, ""));
    // Skip the display-name line that follows a username in paired layout.
    if (paired && lines[i + 1] !== undefined && !lines[i + 1]!.startsWith("@")) i++;
  }
  return out;
}

/** Returns everyone in `following` that is absent from `followers`. */
export function findNotFollowingBack(
  followers: readonly string[],
  following: readonly string[],
): string[] {
  const followerSet = new Set(followers);
  return following.filter((user) => !followerSet.has(user));
}

/** Triggers a .txt download with one "@username" per line. */
export function downloadUsernames(usernames: readonly string[], filename: string): void {
  const content = usernames.map((u) => `@${u}`).join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

const PROFILE_URL_RE = /instagram\.com\/(?:_u\/)?([a-zA-Z0-9._]{1,30})(?=[/?#"'\s<]|$)/g;
const RESERVED_PATHS = new Set([
  "accounts", "explore", "p", "reel", "reels", "stories", "direct", "about",
  "legal", "developer", "help", "privacy", "terms", "web", "static", "tv", "_u",
  "challenge", "emails", "session", "download", "your_activity", "ar", "api",
]);

function usernameFromHref(href: string): string | null {
  for (const m of href.matchAll(PROFILE_URL_RE)) {
    const name = m[1];
    if (name && !RESERVED_PATHS.has(name.toLowerCase())) return name;
  }
  return null;
}

/**
 * Collects usernames from Instagram's "Download your data" JSON.
 * Only real relationship entries (objects with `string_list_data`) are read,
 * so section titles, timestamps and other metadata never become profiles.
 */
function collectFromJson(node: unknown, out: string[]): void {
  if (Array.isArray(node)) {
    node.forEach((n) => collectFromJson(n, out));
    return;
  }
  if (!node || typeof node !== "object") return;
  const obj = node as Record<string, unknown>;
  const list = obj["string_list_data"];
  if (Array.isArray(list)) {
    const first = list[0] as Record<string, unknown> | undefined;
    const title = typeof obj["title"] === "string" ? (obj["title"] as string).trim() : "";
    const value = typeof first?.["value"] === "string" ? (first["value"] as string).trim() : "";
    const href = typeof first?.["href"] === "string" ? usernameFromHref(first["href"] as string) : null;
    const name = value || title || href;
    if (name && VALID_USERNAME.test(name.toLowerCase().replace(/^@/, ""))) out.push(name);
    return;
  }
  Object.values(obj).forEach((v) => collectFromJson(v, out));
}

/** Reads `{ label: "Username", value: "x" }` style entries from newer exports. */
function collectLabeledJson(node: unknown, out: string[]): void {
  if (Array.isArray(node)) {
    node.forEach((n) => collectLabeledJson(n, out));
    return;
  }
  if (!node || typeof node !== "object") return;
  const obj = node as Record<string, unknown>;
  const label = typeof obj["label"] === "string" ? obj["label"].toLowerCase() : "";
  const value = typeof obj["value"] === "string" ? obj["value"].trim().replace(/^@/, "") : "";
  if (/user ?name|nome de usu/.test(label) && VALID_USERNAME.test(value.toLowerCase())) {
    out.push(value);
    return;
  }
  Object.values(obj).forEach((v) => collectLabeledJson(v, out));
}

/**
 * Extracts usernames from an uploaded file (.json / .html from the Instagram
 * data export, or plain .txt). Returns one username per line.
 */
export async function extractUsernamesFromFile(file: File): Promise<string> {
  const text = await file.text();
  const found: string[] = [];
  const trimmed = text.trim();
  const isJson = trimmed.startsWith("{") || trimmed.startsWith("[");
  const isHtml = /<html|<a\s|<div/i.test(trimmed.slice(0, 5000));

  if (isJson) {
    try {
      const data: unknown = JSON.parse(trimmed);
      collectFromJson(data, found);
      // Newer export formats (label_values etc.): read any "Username" value.
      if (found.length === 0) collectLabeledJson(data, found);
    } catch {
      // Not valid JSON; fall through to URL / text extraction.
    }
  }
  if (found.length === 0 && (isJson || isHtml)) {
    // Read every Instagram profile link in the file, never the raw text.
    for (const m of text.matchAll(/https?:\\?\/\\?\/(?:www\.)?instagram\.com\\?\/[^"'\s<>]+/gi)) {
      const name = usernameFromHref(m[0].replace(/\\\//g, "/"));
      if (name) found.push(name);
    }
  }
  if (found.length === 0) {
    // Only plain text files are pasted as-is; JSON/HTML never dump raw content.
    return isJson || isHtml ? "" : text;
  }
  // Prefix with "@" so values from the official export are trusted as-is.
  return parseUsernames(found.map((u) => `@${u.replace(/^@/, "")}`).join("\n"))
    .map((u) => `@${u}`)
    .join("\n");
}

/**
 * Reads the whole Instagram export .zip and extracts usernames only from
 * the entries whose path matches `pattern` (e.g. pending follow requests).
 * Returns an empty string when no matching entry is found.
 */
export async function extractUsernamesFromZip(file: File, pattern: RegExp): Promise<string> {
  const { unzipSync } = await import("fflate");
  const entries = unzipSync(new Uint8Array(await file.arrayBuffer()), {
    filter: (f) => pattern.test(f.name) && /\.(json|html?)$/i.test(f.name),
  });
  const decoder = new TextDecoder();
  const parts = await Promise.all(
    Object.entries(entries).map(([name, data]) =>
      extractUsernamesFromFile(new File([decoder.decode(data)], name.split("/").pop() ?? name)),
    ),
  );
  return parts.filter((p) => p.trim()).join("\n");
}

/** True when the file looks like a ZIP archive (by name or magic bytes). */
export async function isZipFile(file: File): Promise<boolean> {
  if (/\.zip$/i.test(file.name)) return true;
  const head = new Uint8Array(await file.slice(0, 2).arrayBuffer());
  return head[0] === 0x50 && head[1] === 0x4b;
}

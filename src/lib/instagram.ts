/**
 * Utilities for parsing raw pasted Instagram data into clean username lists.
 * Everything runs client-side so very large lists stay fast.
 */

const USERNAME_RE = /@?([a-zA-Z0-9._]{1,30})/g;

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

/**
 * Extracts valid Instagram usernames from arbitrary pasted text.
 * Duplicates are removed while preserving first-seen order.
 */
export function parseUsernames(raw: string): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const out: string[] = [];

  for (const line of raw.split(/\r?\n/)) {
    const matches = line.matchAll(USERNAME_RE);
    for (const match of matches) {
      const candidate = match[1]?.toLowerCase().replace(/^[._]+|[._]+$/g, "");
      if (!candidate) continue;
      if (candidate.length < 2) continue;
      if (/^\d+$/.test(candidate)) continue; // pure numbers (dates, counts)
      if (NOISE.has(candidate)) continue;
      if (seen.has(candidate)) continue;
      seen.add(candidate);
      out.push(candidate);
    }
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

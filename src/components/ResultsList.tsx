import { useMemo, useState, type ReactNode } from "react";
import { ListOrdered, Search, UserMinus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UsernameCard } from "@/components/UsernameCard";
import { OneByOneMode } from "@/components/OneByOneMode";
import { useLanguage } from "@/lib/i18n";

export interface ResultsListProps {
  usernames: readonly string[];
  pageSize?: number;
  /** Optional callout shown inside the list area, above the search bar. */
  notice?: ReactNode;
  /** Profiles manually marked as deactivated. */
  deactivated?: ReadonlySet<string>;
  onToggleDeactivated?: (username: string) => void;
}

/**
 * Renders the "not following back" list with search + incremental rendering,
 * so lists with tens of thousands of entries stay responsive.
 * An optional (off by default) "one by one" mode walks through profiles.
 */
export function ResultsList({
  usernames: allUsernames,
  pageSize = 200,
  notice,
  deactivated,
  onToggleDeactivated,
}: ResultsListProps) {
  const { t, locale } = useLanguage();
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(pageSize);
  const [oneByOne, setOneByOne] = useState(false);
  const [onlyActive, setOnlyActive] = useState(true);

  const hiddenCount = deactivated ? allUsernames.filter((u) => deactivated.has(u)).length : 0;
  const usernames = useMemo(
    () => (onlyActive && deactivated ? allUsernames.filter((u) => !deactivated.has(u)) : allUsernames),
    [allUsernames, deactivated, onlyActive],
  );

  const filtered = useMemo(() => {
    // Normalize: ignore "@", spaces, profile URLs and letter case.
    const q = query
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?instagram\.com\//, "")
      .replace(/[@\s/]/g, "");
    if (!q) return usernames;
    return usernames.filter((u) => u.toLowerCase().replace(/^@/, "").includes(q));
  }, [usernames, query]);

  const shown = filtered.slice(0, visible);

  if (allUsernames.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <UserMinus className="mx-auto size-8 text-muted-foreground" />
        <p className="mt-3 text-sm font-medium text-foreground">
          {t("results.allBack")}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{t("results.nothingToDo")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-end gap-2">
        {deactivated && (
          <Button
            variant={onlyActive ? "default" : "outline"}
            size="sm"
            aria-pressed={onlyActive}
            onClick={() => {
              setOnlyActive((v) => !v);
              setVisible(pageSize);
            }}
          >
            {t("results.onlyActive")}
            {hiddenCount > 0 && ` · ${hiddenCount.toLocaleString(locale)} ${t("results.hiddenDeactivated")}`}
          </Button>
        )}
        <Button
          variant={oneByOne ? "default" : "outline"}
          size="sm"
          aria-pressed={oneByOne}
          onClick={() => setOneByOne((v) => !v)}
        >
          <ListOrdered className="size-4" />
          {oneByOne ? t("results.backToList") : t("results.oneByOne")}
        </Button>
      </div>
      {notice && <div>{notice}</div>}
      {oneByOne ? (
        <OneByOneMode
          usernames={filtered}
          {...(onToggleDeactivated ? { onMarkDeactivated: onToggleDeactivated } : {})}
        />
      ) : (
      <>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisible(pageSize);
          }}
          placeholder={t("results.searchPlaceholder")}
          aria-label={t("results.searchAria")}
          className="pl-9"
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((username) => (
          <UsernameCard
            key={username}
            username={username}
            deactivated={deactivated?.has(username) ?? false}
            {...(onToggleDeactivated ? { onToggleDeactivated } : {})}
          />
        ))}
      </div>

      {shown.length === 0 && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          {t("results.noMatch")} “{query}”.
        </p>
      )}

      {visible < filtered.length && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={() => setVisible((v) => v + pageSize)}>
            {t("results.showMore")} ({(filtered.length - visible).toLocaleString(locale)} {t("results.remaining")})
          </Button>
        </div>
      )}
      </>
      )}
    </div>
  );
}

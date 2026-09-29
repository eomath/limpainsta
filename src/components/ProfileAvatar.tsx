import { cn } from "@/lib/utils";

export interface ProfileAvatarProps extends React.ComponentProps<"span"> {
  username: string;
  size?: "sm" | "lg";
}

/**
 * Instagram does not allow third-party sites to load real profile photos
 * (hotlinking is blocked and there is no public API), so we render a
 * deterministic initial-letter avatar: the gradient hue is derived from
 * the username, so each profile always gets the same recognizable icon.
 */
const HUES = [340, 25, 45, 280, 200, 160, 10, 320];

function hueFromUsername(username: string): number {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = (hash * 31 + username.charCodeAt(i)) >>> 0;
  }
  return HUES[hash % HUES.length] ?? 340;
}

export function ProfileAvatar({ username, size = "sm", className, ...props }: ProfileAvatarProps) {
  const initial = (username.trim().charAt(0) || "?").toUpperCase();
  const hue = hueFromUsername(username);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-bold text-white",
        size === "sm" ? "size-8 text-sm" : "size-16 text-2xl",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 85% 55%), hsl(${(hue + 40) % 360} 80% 45%))`,
      }}
      {...props}
    >
      {initial}
    </span>
  );
}

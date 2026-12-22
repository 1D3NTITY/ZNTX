import type { LiveStatus } from "@/lib/status";
import { formatLiveStatus } from "@/lib/labels";

const DOT: Record<LiveStatus["status"], string> = {
  operational: "var(--status-online)",
  degraded: "var(--status-paper)",
  down: "var(--status-down)",
};

export function LiveBadge({ live, fallback }: { live: LiveStatus | null; fallback?: string }) {
  const formatted = formatLiveStatus(live);
  if (!formatted && !fallback) return null;
  const color = live ? DOT[live.status] : undefined;

  return (
    <span className="inline-flex items-center gap-2 text-sm text-foreground">
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${color ? "" : "border border-foreground-muted"}`}
        style={color ? { backgroundColor: color, boxShadow: `0 0 8px ${color}` } : undefined}
      />
      {formatted?.label ?? fallback}
    </span>
  );
}

import type { LiveStatus } from "@/lib/status";

export function countRunning(statuses: Record<string, LiveStatus | null>) {
  const all = Object.values(statuses);
  return { running: all.filter((s) => s?.status === "operational").length, total: all.length };
}

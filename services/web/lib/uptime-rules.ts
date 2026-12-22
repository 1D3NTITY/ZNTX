import type { LiveStatusValue } from "./status";
import type { KumaReachability } from "./kuma";

// Keine Antwort, obwohl Kuma den Dienst erreicht: Problem des Prüflaufs, kein Ausfall.
export function countsAsCheck(value: LiveStatusValue | null, reachability: KumaReachability): boolean {
  return value !== null || reachability !== "up";
}

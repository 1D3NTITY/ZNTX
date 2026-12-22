import { describe, expect, it } from "vitest";
import { countRunning } from "./live-summary";
import { countsAsCheck } from "./uptime-rules";
import type { LiveStatus } from "./status";

const badge = (status: LiveStatus["status"]): LiveStatus => ({ schema: "badge", status });

describe("countRunning", () => {
  it("zählt nur Dienste, die sich selbst als laufend melden", () => {
    expect(
      countRunning({ a: badge("operational"), b: badge("degraded"), c: badge("down"), d: null }),
    ).toEqual({ running: 1, total: 4 });
  });

  it("bleibt ohne Daten bei null", () => {
    expect(countRunning({})).toEqual({ running: 0, total: 0 });
  });
});

describe("countsAsCheck", () => {
  it("zählt jede echte Antwort", () => {
    expect(countsAsCheck("operational", "up")).toBe(true);
    expect(countsAsCheck("degraded", "up")).toBe(true);
    expect(countsAsCheck("down", "unknown")).toBe(true);
  });

  it("wertet einen gescheiterten Prüflauf nicht als Ausfall, wenn der Dienst erreichbar ist", () => {
    expect(countsAsCheck(null, "up")).toBe(false);
  });

  it("zählt fehlende Antworten, wenn der Dienst auch sonst nicht erreichbar ist", () => {
    expect(countsAsCheck(null, "down")).toBe(true);
    expect(countsAsCheck(null, "unknown")).toBe(true);
  });
});

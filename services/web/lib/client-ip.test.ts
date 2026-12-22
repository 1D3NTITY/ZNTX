import { describe, expect, it } from "vitest";
import { getClientIp } from "./client-ip";

describe("getClientIp", () => {
  it("nutzt die von Caddy gesetzte Adresse", () => {
    expect(getClientIp(new Headers({ "x-forwarded-for": "203.0.113.7" }))).toBe("203.0.113.7");
  });

  it("ignoriert einen vom Client gesetzten cf-connecting-ip-Header", () => {
    const headers = new Headers({
      "cf-connecting-ip": "198.51.100.1",
      "x-forwarded-for": "203.0.113.7",
    });
    expect(getClientIp(headers)).toBe("203.0.113.7");
  });

  it("nimmt bei mehreren Einträgen den letzten, nicht den fälschbaren ersten", () => {
    expect(getClientIp(new Headers({ "x-forwarded-for": "198.51.100.1, 203.0.113.7" }))).toBe(
      "203.0.113.7",
    );
  });

  it("fällt ohne Header auf einen gemeinsamen Schlüssel zurück", () => {
    expect(getClientIp(new Headers({ "cf-connecting-ip": "198.51.100.1" }))).toBe("unknown");
    expect(getClientIp(new Headers({ "x-forwarded-for": "" }))).toBe("unknown");
  });
});

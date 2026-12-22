// Nur der letzte X-Forwarded-For-Eintrag stammt von unserem Caddy; zntx.de ist DNS-only, cf-connecting-ip wäre fälschbar.
export function getClientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

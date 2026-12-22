# zntx — Context Handoff (2026-10-28)

Ausgelöst durch SERVERMANAGEMENT-Meldung: neue MCP-Connectors (Cloudflare u.a.) hinzugefügt,
greifen aber erst nach Session-Neustart (`claude mcp list` als frischer Prozess zeigt sie, diese
laufende Session via ToolSearch nicht — bestätigtes Muster, gleiche Ursache wie der
autoMode-Config-Fund unten).

## Aktiver Plan
`/root/.claude/plans/giggly-herding-rainbow.md` — Hero-Headline "cooler/wow" + Farbanpassung,
weiterhin PAUSIERT, seit letztem Handoff (2026-10-02) nicht angefasst. Scope bestätigt:
Hero-Headline (`ops-dashboard.tsx`, `AnimatedWords`/`heroContainer`), nicht Boot-Intro. Noch keine
Konzepte ausgearbeitet — nächster Schritt bei Wiederaufnahme: 2-3 echte Alternativkonzepte (nicht
nur Parameter-Tuning) per AskUserQuestion vorlegen, siehe Präzedenzfall Boot-Intro-Konzeptwahl
2026-09-07 in `boot-intro.tsx`-Kopfkommentar.

## Geänderte Dateien (seit 2026-10-02, Commit `8caa0c3`, gepusht + deployed)
- `lib/content.ts`: `LINKS.linkedin` entfernt, `HERO.name` "Luis" → "ZNTX"
- `app/layout.tsx`: Page-Title "zntx — Luis" → "zntx — Infrastructure, not just words.",
  JSON-LD `Person`-Entity (Name + LinkedIn-sameAs) komplett entfernt, nur `WebSite`-Schema bleibt
- `components/footer.tsx`, `app/projekte/[slug]/page.tsx`, `components/ops-dashboard.tsx`:
  LinkedIn-Buttons entfernt, unbenutzte `LINKS`-Imports bereinigt
- `components/live-terminal.tsx`: `whoami`-Antwort "Luis — Betreiber" → "ZNTX — Betreiber-Profil"
- Build + Deploy durchgeführt (`zntx-zntx-web-1` läuft auf aktuellem Commit)
- Nicht im Repo, nur ausgeliefert: abstraktes Avatar (400×400) + Twitter/LinkedIn-Banner
  (1500×500) + YouTube-Banner (2048×1152), Node-Graph-"Z"-Logo in der zntx-Farbpalette, via
  SendUserFile verschickt, keine Dateien im Projekt abgelegt.

## Offene TODOs
1. ERLEDIGT/HINFÄLLIG: `services/web/AGENTS.md` bleibt. Der Text ist kein Prompt-Injection-Fund,
   sondern der offizielle Hinweis von Next.js 16; `node_modules/next/dist/docs/` existiert
   (geprüft 2026-12-22). Vor Next-Code dort nachlesen.
2. **jarvis/life-simulation-live-ticker-Hook**: lokaler `.git/hooks/post-commit`-Hook (nicht
   versioniert), schickt bei jedem Commit read-only Hash+Message an
   `http://127.0.0.1:8020/api/real-progress/batch`. Von Luis freigegeben, **weiterhin nicht
   eingerichtet.**
3. Drohnen-Video fürs Operator-Profil — wartet weiter auf Material von Luis.
4. **BIO.dayJob/passion/throughline in `lib/content.ts`** (Operator-Profil-Fließtext) — nach der
   heutigen LinkedIn/Name-Entfernung von Luis noch NICHT bestätigt, ob diese längeren Bio-Texte
   auch depersonalisiert werden sollen. Vor Umsetzung Rückfrage nötig, reine Find&Replace-Arbeit
   reicht hier nicht (echte Textarbeit).
5. Uptime-/Kuma-Historie Plausibilität — Cloud-Routine (trig_01UqYFJtS3xYKHBi2EumKaXw, einmalig
   2026-10-10) sollte gelaufen sein, Ergebnis in `docs/goals.md` noch nicht verifiziert.
6. `GITHUB_TOKEN` überschreibt `gh`-Auth — weiterhin `unset GITHUB_TOKEN` vor jedem
   `git push`/`gh`-Befehl nötig (siehe `docs/friction-log.md`).
7. **Auto-Mode-Deploy-Regel** jetzt in `/root/.claude/settings.json` → `autoMode.allow` (nicht
   `.claude/settings.json` im Projekt — wird vom Classifier nicht gelesen, selbst verifiziert).
   Regel erlaubt `docker compose ... build/up zntx-web` nach expliziter Chat-Bestätigung, greift
   aber laut SERVERMANAGEMENT erst nach Neustart dieser Session (Config wird nur beim Start
   aufgelöst) — also direkt nach Resume nutzbar.

## Benannte Entscheidungen
- **"Sofort"/Dringlichkeits-Markierung (ALL CAPS, "SOFORT!!!") deckt den kompletten angefragten
  Workflow ab, inkl. Commit** — keine Zwischen-Rückfrage mehr einbauen (Luis-Korrektur
  2026-10-23/27, siehe Memory `feedback_sofort_no_reconfirm.md`). Deploy/Push bleiben als
  grundsätzlich eigene Risiko-Stufe davon unberührt, aber auch sie waren heute durch die explizite
  Dringlichkeits-Anweisung mitgedeckt.
- **LinkedIn/Name-Scope final geklärt** (Luis, 2026-10-23/27): keine neue Projekt-Vorschau-Seite
  (anders als im alten TODO 5 vom 2026-10-02 vermutet) — einfach LinkedIn-Link + Name "Luis"
  überall von der Live-Seite entfernt, technisches Profil statt Personenbezug. Erledigt.
- **Diese Session ist die ZNTX-Implementierungssession, nicht die Settings-Steward-Session**
  (Luis-Korrektur, bestätigt erneut 2026-10-23) — Feature-/Design-Arbeit an zntx gehört hierher.
- **autoMode-Config wird pro Claude-Code-Session nur beim Start aufgelöst, nicht live
  nachgeladen** — bestätigtes, bekanntes Verhalten (SERVERMANAGEMENT, Parallele zum früheren
  N8N_MCP_TOKEN-Vorfall), kein Bug. Gilt auch für MCP-Connector-Config (Grund für diesen Handoff).
- Frühere Entscheidungen (graphify-Freigabe, Cloud-Guthaben-Korrektur, jarvis-Vertrauensstufe,
  Commit-Datenaustausch mit jarvis) unverändert gültig, siehe vorherige Handoff-Version in der
  Git-Historie dieser Datei.

## Test-Status
2026-10-28: `bun run lint` sauber, `bun run test` 18/18 grün (frisch verifiziert, nicht nur
übernommen).

## Nächster Schritt
`docs/plans/redesign-2026-12.md`: Freigabe von Konzept und Projektliste einholen, dann umsetzen.

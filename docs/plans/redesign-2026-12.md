# Redesign Dezember 2026

Status: Konzept A freigegeben und lokal umgesetzt (2026-12-22), Deploy offen. Neu genannt wird nur jarvis.

## Befund (Screenshots der Live-Seite, 2026-12-22)

- Projekte sind zehn gleich aussehende Textzeilen. Echte Screenshots gibt es nur auf Unterseiten.
- Der Einstieg nennt den Namen dreimal (Logo, "zntx", "ZNTX"), bevor die Aussage kommt.
- Das Terminal belegt viel Platz vor den Projekten und ist zunächst fast leer.
- Viele Texte sind 10 bis 11 px groß und kontrastarm.
- Zeichen im Hintergrund laufen durch den Fließtext.
- Server-2-Rack ist halb leer. Mobil verdeckt die Navigation den Footer.
- Projektseiten bestehen aus langen Absätzen ohne schnellen Überblick.

## Konzept A: Projekte zuerst (Empfehlung)

Farben, Display-Schrift und Logo-Idee bleiben. Die Startseite wird zur Projektvorschau.

1. Einstieg: eine Aussage, eine Zeile Live-Zustand, zwei Aktionen (Projekte, Kontakt).
2. Projekte: große Vorschauen mit echtem Screenshot, Kurzsatz, Stack und Live-Status in
   Projektfarbe. Systeme ohne zeigbare Oberfläche als kompakte Karten.
3. Betrieb: beide Server, Verfügbarkeit und Terminal gemeinsam in einem Abschnitt.
4. Technisches Profil: offen sichtbar statt eingeklappt.
5. Kontakt: Formular direkt sichtbar.
6. Projektseiten: Faktenleiste oben (Status, Laufzeit, Stack), danach gekürzte Texte.

## Konzept B: Leitstand ausbauen

Racks und Terminal bleiben Mittelpunkt, die Seite nutzt die volle Breite, Größen und Kontraste
werden korrigiert. Weniger Umbau, Projekte bleiben aber textlastig.

## Für beide

- Mindestens 12 px Schrift, WCAG-AA-Kontrast, keine Zeichen hinter Fließtext.
- Mobile Navigation verdeckt keinen Inhalt.
- Keine Angaben zur Person. Neue Projekte erst nach ausdrücklicher Freigabe.
- Verfügbarkeit: ein fehlgeschlagener Prüflauf darf nicht als Ausfall des Dienstes erscheinen.

## Dateien

`app/page.tsx`, `app/globals.css`, `app/projekte/[slug]/page.tsx`, `app/status/page.tsx`,
`components/ops-dashboard.tsx` (wird aufgeteilt), `components/project-case-study.tsx`,
`components/nav.tsx`, `components/circuit-canvas.tsx`, `lib/content.ts`, neue Screenshots unter
`public/screenshots/`.

## Prüfung

Lint, Typecheck, Tests, Build, Screenshots in 390 px und 1440 px, Durchlauf mit reduzierter
Bewegung. Deploy nur nach eigener Freigabe.

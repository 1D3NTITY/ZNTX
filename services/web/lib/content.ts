export type ProjectStatus = "live" | "paper-trading" | "internal" | "archived" | "concept";

export type ProjectNode = {
  id: string;
  name: string;
  role: string;
  status: ProjectStatus;
  /** Fehlt bei archivierten Projekten ohne aktuellen Server. */
  server?: "server-1" | "server-2";
  url?: string;
  /** Grobes Laufzeit-Datum, nur wenn bekannt. */
  since?: string;
  /** Ein bis zwei Sätze für Startseite und Seitenkopf. */
  summary: string;
  stack: string[];
  /** Was gebaut wurde, je Eintrag ein Punkt. */
  highlights: string[];
  challenge: string;
  outcome: string;
  accentColor: string;
  /** Echter Screenshot unter public/screenshots/, kein Mockup. Interne Tools nur mit Demo-Daten. */
  screenshot?: string;
  screenshotCaption?: string;
  /** Was davon eigene Arbeit ist und wo KI beteiligt war. */
  myWork: string;
};

// Reihenfolge = Reihenfolge auf der Startseite.
export const PROJECTS: ProjectNode[] = [
  {
    id: "ravepuls",
    name: "Ravepuls",
    role: "Event-Plattform",
    status: "live",
    accentColor: "var(--project-ravepuls)",
    server: "server-1",
    since: "Juli 2026",
    url: "https://ravepuls.de",
    screenshot: "/screenshots/ravepuls.webp",
    summary:
      "Sammelt Raves und Electronic-Events aus Telegram-Kanälen und Venue-Websites und zeigt sie nach Stadt sortiert.",
    stack: ["FastAPI", "Next.js", "Telethon", "Browserless/Chromium", "Cloudflare Turnstile", "Instagram-Automation"],
    highlights: [
      "Ein Telegram-Userbot liest ausgewählte Kanäle mit, Browser-Automation liest Venue-Websites aus. Beides läuft in dieselbe Pipeline, die Dubletten erkennt.",
      "Ein Punktesystem veröffentlicht Events automatisch, sobald die Daten verlässlich genug sind. Filter für Neutralität und Genre halten unpassende Einträge zurück.",
      "Events gehen automatisch mit Original-Flyer und Kurzlink auf Instagram.",
      "Ein Sicherheitsaudit in fünf Phasen brachte unter anderem eine Nonce-basierte CSP und einen gehärteten Flyer-Upload.",
      "KI-gestützte Inhalte sind sichtbar gekennzeichnet. Auskunft und Löschung erledigen Nutzer selbst im Konto.",
    ],
    challenge:
      "Eine vollständige Domain-Migration von .eu nach .de im laufenden Betrieb, ohne kaputte Links, doppelte Inhalte oder verlorene Nutzer.",
    outcome: "ravepuls.de läuft öffentlich und füllt sich weitgehend von selbst.",
    myWork:
      "Architektur, Extraktions-Pipeline, Filter und Sicherheitsaudit sind eigene Arbeit.",
  },
  {
    id: "foodapp",
    name: "Food & Fitness App",
    role: "Web- und Mobile-App",
    status: "live",
    accentColor: "var(--project-foodapp)",
    server: "server-1",
    since: "Mai 2026",
    url: "https://app.zblt.eu",
    screenshot: "/screenshots/foodapp.webp",
    summary:
      "Ernährung und Training in einer App für Web und Smartphone. Weil es um Gesundheitsdaten geht, steckt der Datenschutz im Datenmodell.",
    stack: ["FastAPI", "Next.js", "Expo / React Native", "Postgres", "Redis", "Alembic", "n8n"],
    highlights: [
      "Ein FastAPI-Backend versorgt die Next.js-Web-App und die Expo-App für Smartphones.",
      "Zugriffskontrolle, Export und Löschung sind Teil des Datenmodells. Nutzer erledigen beides selbst.",
      "Zwei-Faktor-Anmeldung mit Schutz gegen wiederverwendete Codes, auch beim Google-Login.",
      "Eine CI-Pipeline prüft Lint, Typen, Tests und Build vor jedem Release.",
      "Die Google-Fit-Anbindung flog raus, als Google das Ende der Schnittstelle ankündigte.",
    ],
    challenge:
      "Ein Backend für zwei sehr verschiedene Clients konsistent halten, ohne Logik zu duplizieren, und Mobile-Updates ausliefern, ohne auf App-Store-Prüfungen zu warten.",
    outcome:
      "Ein Produkt, das Gesundheitsdaten nach DSGVO Art. 9 behandelt und die Betroffenenrechte direkt in der App anbietet.",
    myWork: "Backend-Architektur, Datenmodell, DSGVO-Umsetzung und Sicherheitshärtung sind eigene Arbeit.",
  },
  {
    id: "qntx",
    name: "qntx",
    role: "Krypto-Trading-Bot",
    status: "paper-trading",
    accentColor: "var(--project-qntx)",
    server: "server-2",
    since: "Juli 2026",
    url: "https://qntx.zblt.eu",
    screenshot: "/screenshots/qntx.webp",
    screenshotCaption:
      "Das Research-Ledger. „No Edge Found“ heißt: Die Hypothese wurde getestet und verworfen. Auch negative Ergebnisse bleiben dokumentiert.",
    summary:
      "Handelt mit Spielgeld, bis schriftlich festgelegte Kriterien erfüllt sind. Jede Strategie muss sich erst an historischen Daten beweisen.",
    stack: ["CCXT", "Optuna", "Walk-Forward-Backtesting", "8-Modell-KI-Ensemble"],
    highlights: [
      "13 Handelssignale aus technischer Analyse und Marktkontext, angebunden an Kraken über CCXT.",
      "Acht KI-Modelle bewerten die Marktstimmung per Mehrheitsentscheid. Fällt eines aus, läuft der Rest weiter.",
      "Die Gewichtung wird mit Optuna abgestimmt und per Walk-Forward-Verfahren geprüft.",
      "Stop-Loss, Trailing-Stop, Kill-Switch und Circuit-Breaker greifen auch dann, wenn alle Modelle ausfallen.",
      "Jeder Trade ist mit Einstiegsdaten, Verlauf und Konfigurationsstand nachvollziehbar.",
    ],
    challenge:
      "Eine Risikokette bauen, die ohne funktionierende KI auskommt. Ein eigenes Sicherheitsaudit mit rund 150 Punkten fand dabei eine falsch berechnete Handelsgebühr.",
    outcome:
      "Läuft im Paper-Trading. Echtes Kapital gibt es erst, wenn die Go-Live-Kriterien erfüllt sind.",
    myWork:
      "Signalarchitektur, Risikokette und Sicherheitsaudit sind eigene Arbeit. Die KI-Modelle liefern nur Eingaben, die Regeln stehen fest.",
  },
  {
    id: "buchhaltung",
    name: "Buchhaltungsassistent",
    role: "Internes KI-Werkzeug",
    status: "internal",
    accentColor: "var(--project-buchhaltung)",
    server: "server-1",
    since: "August 2026",
    screenshot: "/screenshots/buchhaltung.webp",
    screenshotCaption: "Ansicht mit fiktiven Demo-Daten.",
    summary:
      "Liest Belege per OCR, sortiert sie vor und übergibt sie an die Buchhaltungssoftware. Dazu kommen Cashflow, Budgets und Steuerrücklage.",
    stack: ["FastAPI", "Next.js", "Postgres", "Mistral (OCR/LLM)", "FastBill API", "Docker Compose"],
    highlights: [
      "Belege kommen per Upload oder E-Mail, werden per OCR gelesen, strukturiert und an FastBill übergeben.",
      "Die Steuerrücklage wird nach § 32a EStG berechnet, dazu gibt es einen Tracker für die Kleinunternehmergrenze.",
      "Die Auswertung erkennt ungewöhnliche Ausgaben und fehlende Nachweise.",
      "GoBD, E-Rechnung und DATEV-Export übernimmt bewusst die FastBill-API statt eigener Code.",
    ],
    challenge:
      "Ein eigenes Sicherheitsaudit mit 40 Punkten zeigte, dass interne Endpunkte von außen erreichbar waren. Der Fehler ist behoben, der Chat-Assistent zusätzlich gegen Prompt-Injection gehärtet.",
    outcome: "Im Einsatz mit geprüftem Backup, Wiederherstellung, Export und Löschung.",
    myWork:
      "Architektur, Datenmodell und Sicherheitsaudit sind eigene Arbeit. Texte, die der Assistent ausgibt, sind KI-Output.",
  },
  {
    id: "jarvis",
    name: "jarvis",
    role: "Persönlicher Assistent und Simulation",
    status: "internal",
    accentColor: "var(--project-jarvis)",
    server: "server-1",
    since: "September 2026",
    summary:
      "Ein Assistent, der Server im Blick behält und eine simulierte Firmenwelt steuert. Nur im privaten Netz erreichbar.",
    stack: ["FastAPI", "Python", "SQLite", "Whisper", "Piper", "Docker Compose"],
    highlights: [
      "Eine laufende Simulation bildet Ausbildung, Arbeitsmarkt, Firmen und Gründungen ab.",
      "Jedes Ereignis landet in einem Protokoll mit Hash-Kette, sodass nachträgliche Änderungen auffallen. Ein SQLite-Index macht es durchsuchbar.",
      "Ein Überwachungsteil liest den Zustand beider Server und schließt erledigte Warnungen selbst.",
      "Spracherkennung und Sprachausgabe laufen auf dem eigenen Server.",
    ],
    challenge:
      "Ein wachsendes Ereignisprotokoll schnell durchsuchbar halten, ohne die Kette zu unterbrechen.",
    outcome: "Läuft intern und wird weiterentwickelt. Von außen ist das System nicht erreichbar.",
    myWork: "Konzept, Regeln und Betrieb sind eigene Arbeit. Der Code entsteht mit KI-Coding-Agenten.",
  },
  {
    id: "matrix-chat",
    name: "matrix-chat",
    role: "Privater Chat-Server",
    status: "live",
    accentColor: "var(--project-matrix-chat)",
    server: "server-1",
    since: "Juli 2026",
    url: "https://matrix.zntx.de",
    summary:
      "Selbst betriebener Matrix-Server für einen geschlossenen Kreis, mit Brücken zu WhatsApp und Telegram.",
    stack: ["Tuwunel (Rust)", "RocksDB (embedded)", "Caddy", "WhatsApp-Bridge", "Telegram-Bridge"],
    highlights: [
      "Der Server läuft mit Tuwunel und eingebetteter RocksDB, ohne zusätzlichen Datenbank-Container.",
      "Registrierung geht nur mit Einladung, die Föderation mit fremden Servern ist abgeschaltet.",
      "Brücken zu WhatsApp und Telegram holen bestehende Kontakte in denselben Client.",
    ],
    challenge:
      "Einen Rust-Dienst sauber in dieselbe Caddy-Architektur einbinden wie die Web-Projekte und zwei Brücken stabil daneben betreiben.",
    outcome: "Läuft ohne offene Registrierung und ohne Angriffsfläche durch Föderation.",
    myWork: "Einrichtung, Brücken, Härtung und Betrieb sind eigene Arbeit.",
  },
  {
    id: "wardogs-community",
    name: "ZBLT",
    role: "Discord-Bot mit Dashboard",
    status: "concept",
    accentColor: "var(--project-wardogs)",
    server: "server-2",
    since: "September 2026",
    url: "https://zblt.eu",
    summary: "Bot und Web-Dashboard für eine Gaming-Community: Moderation, Tickets, Rollen und Events.",
    stack: ["discord.py", "OAuth2", "systemd", "nginx"],
    highlights: [
      "Der Code stammt vom früheren Arma-Bot und wurde von allem Spielspezifischen befreit, von rund 6200 auf 3900 Zeilen.",
      "32 Slash-Commands decken Moderation mit Protokoll, Tickets, Event-Anmeldung und Rollenwahl ab.",
      "Das Dashboard nutzt die Discord-Anmeldung per OAuth2.",
    ],
    challenge:
      "Die allgemeinen Funktionen von der Arma-Integration trennen, ohne den laufenden Bot zu gefährden.",
    outcome: "Die technische Basis steht. Das Community-Konzept darauf ist noch im Aufbau.",
    myWork: "Der Umbau von Bot und Dashboard sowie die Entscheidung gegen einen Neubau sind eigene Arbeit.",
  },
  {
    id: "zntx",
    name: "zntx",
    role: "Diese Website",
    status: "live",
    accentColor: "var(--project-zntx)",
    server: "server-1",
    since: "Juli 2026",
    url: "https://zntx.de",
    summary: "Diese Seite fragt die Systeme beim Aufruf selbst ab und zeigt, was gerade läuft.",
    stack: ["Next.js", "Docker Compose", "Caddy", "Postgres", "Drizzle ORM"],
    highlights: [
      "Der Live-Zustand kommt aus den Status-Endpunkten der einzelnen Projekte und ist höchstens eine Minute alt.",
      "Die Erreichbarkeit misst ein zweites, unabhängiges System. Der Verlauf liegt öffentlich in Git.",
      "Eigene Prüfskripte stoppen KI-Agenten, bevor sie Secrets preisgeben oder riskante Konfiguration schreiben.",
    ],
    challenge: "KI-gestützt entwickeln, ohne ihr blind zu vertrauen. Die Leitplanken dafür mussten selbst gebaut werden.",
    outcome: "Läuft auf eigener Infrastruktur, der angezeigte Build führt direkt zum passenden Commit.",
    myWork:
      "Infrastruktur, Leitplanken und Produktentscheidungen sind eigene Arbeit. Code und Texte hat größtenteils Claude nach klaren Vorgaben geschrieben.",
  },
  {
    id: "wcp-arma",
    name: "WCP Arma-Server",
    role: "Discord-Bot und Gameserver",
    status: "archived",
    accentColor: "var(--project-arma)",
    since: "Ab Mai 2026",
    summary: "Discord-Bot mit direkter Steuerung eines Arma-Reforger-Servers. Bewusst abgeschaltet.",
    stack: ["discord.py", "OAuth2", "RCON", "Pterodactyl/Wings", "Docker"],
    highlights: [
      "Ein Bot mit rund 5000 Zeilen und 36 Befehlen, dazu ein Web-Dashboard mit OAuth2-Anmeldung.",
      "Direkte RCON-Anbindung an den Gameserver.",
      "Ein Ticket-System, das Neustarts des Bots übersteht.",
    ],
    challenge: "Spieler live verfolgen und den Server steuern, dauerhaft über dieselbe RCON-Verbindung.",
    outcome:
      "Lief mehrere Monate und wurde dann bewusst beendet. Der Bot lebt als Grundlage von ZBLT weiter.",
    myWork: "Bot und RCON-Integration sind eigene Arbeit.",
  },
  {
    id: "n8n-automation",
    name: "YouTube-Automatisierung",
    role: "n8n-Workflows",
    status: "archived",
    accentColor: "var(--project-n8n)",
    since: "November 2025 bis Februar 2026",
    summary: "Automatisierter YouTube-Kanal. Sein Scheitern ist der Ursprung der heutigen Betriebsregeln.",
    stack: ["n8n", "Workflow-Automatisierung", "Error-Handling-Pipelines"],
    highlights: [
      "Ein durchgehender n8n-Workflow vom Erstellen bis zum Veröffentlichen der Videos.",
      "Eine eigene Fehlerbehandlung für ausfallsichere Abläufe.",
    ],
    challenge:
      "Die Automatisierung wuchs schneller als ihre Absicherung. Am Ende musste der komplette Server zurückgesetzt werden, die Daten waren verloren.",
    outcome:
      "Der Server wurde sauber neu aufgesetzt. Getrennte Datenbanken, der Umgang mit Secrets und die Leitplanken für KI-Agenten gehen auf diesen Vorfall zurück.",
    myWork: "Aufbau, Fehler und Neuaufbau sind eigene Arbeit.",
  },
];

// zntx zeigt sich selbst und zählt deshalb nicht als betriebenes System.
export const SYSTEMS_TOTAL = PROJECTS.filter((p) => p.id !== "zntx").length;
export const SYSTEMS_IN_OPERATION = PROJECTS.filter(
  (p) => p.id !== "zntx" && p.status !== "archived",
).length;

export type SkillCategory = {
  category: string;
  items: string[];
};

export const CROSS_CUTTING_SKILLS: SkillCategory[] = [
  {
    category: "Infrastruktur",
    items: [
      "Betrieb von zwei Linux-Root-Servern",
      "Docker Compose pro Projekt, systemd wo es besser passt",
      "Caddy als einziger Eingang, Zertifikate über Cloudflare-DNS",
      "SSH nur mit Schlüssel, einer pro Gerät",
    ],
  },
  {
    category: "Entwicklung",
    items: [
      "Backends mit FastAPI und Next.js",
      "Web-Oberflächen mit React, Mobile mit Expo",
      "Postgres, eine Datenbank pro Dienst",
      "Automatisierung mit n8n und Discord-Bots",
    ],
  },
  {
    category: "Sicherheit und Datenschutz",
    items: [
      "Drei eigene Sicherheitsaudits: ravepuls, buchhaltung, qntx",
      "DSGVO-Umsetzung bei Gesundheitsdaten",
      "Kennzeichnung von KI-Inhalten nach EU-AI-Act",
      "Secrets nie im Repository",
    ],
  },
  {
    category: "KI-gestützte Entwicklung",
    items: [
      "Eigene Prüfskripte, die KI-Agenten bei Regelverstößen stoppen",
      "Schutz vor Secret-Leaks und Force-Pushes",
      "KI schreibt Code, Entscheidungen und Freigaben bleiben beim Menschen",
    ],
  },
];

export const LINKS = {
  contactEmail: "kontakt@zntx.de",
};

export const GITHUB_REPO = "https://github.com/1D3NTITY/ZNTX";

export const HERO = {
  headlineLead: "Webseiten und Server,",
  headlineEmphasis: "gebaut und betrieben.",
  intro:
    "Eigene Web-Apps, Bots und KI-Werkzeuge auf zwei Root-Servern. Diese Seite zeigt sie und fragt live ab, was davon gerade läuft.",
  roleTagline: "Full-Stack-Entwicklung und Server-Administration",
};

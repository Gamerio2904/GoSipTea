# GoSipTea — GEO-Sprint-Planung

> Stand: 08.12.2026 · Grundlage: [GEO-IST-ANALYSE.md](GEO-IST-ANALYSE.md) · Auftrag: ChatGPT-Sichtbarkeit
> für „Teebomben kaufen", „Was sind Teebomben?", „Besondere Teegeschenke" u. a. — **ohne** Änderung von
> Design, Layout, Farben, Branding und **ohne** Verschlechterung bestehender SEO-Maßnahmen.
> Gesamtaufwand: **ca. 15–22 h** · Alle Sprints additive Änderungen · Umsetzung in der Reihenfolge unten.

## Sprint-Übersicht

| Sprint | Thema | Aufwand | Kernergebnis |
|---|---|---|---|
| 0 | Technisches Fundament & Quick Wins | 2–3 h | OAI-Bots ausdrücklich erlaubt, 404/Kasse noindex, Sitemap-Generator, llms.txt |
| 1 | Teebomben-Landingpage `teebomben.html` | 4–6 h | Statische Hub-Seite, die die 7 Ziel-Fragen beantwortet (JS-frei lesbar) |
| 2 | Statische Produktseiten + Product-Schema | 5–7 h | 4 TeeBomben als statische Seiten mit Preis/Zutaten + vollständiger Schema.org-Markup |
| 3 | Schema-Anreicherung & Markenkonsolidierung | 2–3 h | Organization/ItemList angereichert, kanonische Markenformulierung |
| 4 | Tests, Validierung & Abschluss-Doku | 2–3 h | Alle Prüfungen grün, GEO-Änderungsdokumentation |

---

## Sprint 0 — Technisches Fundament & Quick Wins (2–3 h)

**Ziel:** Generative Crawler ausdrücklich willkommen heißen, Index-Hygiene, Sipeline automatisieren.

1. `robots.txt`: explizite Blöcke `User-agent: OAI-SearchBot` / `ChatGPT-User` / `GPTBot` mit `Allow: /`
   ergänzen; `User-agent: *` und Sitemap-Zeile bleiben unverändert. Es wird nichts blockiert.
2. `404.html`: `noindex,follow`, Canonical entfernen (404 ist kein eigenes Suchergebnis).
3. `kasse.html`: `noindex,follow` (Demo-Checkout gehört nicht in den Index).
4. `sitemap.xml` vom Build generieren lassen (`scripts/sitegen/build.py`): URL-Liste + `lastmod = Build-Datum`;
   nimmt automatisch neue Seiten aus Sprint 1/2 auf.
5. **Optional** `llms.txt` im Repo-Root: kurze Maschinen-Zusammenfassung der Marke + wichtigsten URLs.

**Abnahme:** robots.txt live mit OAI-SearchBot-Zeile · 404/Kasse noindex · Sitemap lastmod aktuell ·
`git diff` aller übrigen Seiten leer (SEO-Regression: keine Titles/Descriptions/Canonicals angefasst).

## Sprint 1 — Teebomben-Landingpage `teebomben.html` (4–6 h)

**Ziel:** Eine statische Hub-Seite, die ChatGPT (und Google) alle 7 Ziel-Fragen direkt beantwortet.

1. Neue Seite im **bestehenden Design** (page-hero, split, checklist, Karten, Akkordeon) über
   `sitegen/pages_core.py` → `teebomben.html`.
2. Content: je **H2-Frage + direkte Antwort im ersten Satz** (Was sind Teebomben? · Wie funktionieren
   sie? · Was macht die GoSipTea-TeeBombe besonders? · Welche Geschmacksrichtungen? · Wo kaufen? ·
   Als Geschenkidee? · Zubereitung) + Vergleichstabelle „TeeBombe vs. klassischer Tee" +
   Geschenk-Sektion (Probierpaket, Winter Edition) + CTA → `sortiment.html?cat=teebomben`.
   Ehrlicher Demo-Shop-Hinweis bleibt (konsistent mit Service-FAQ).
3. JSON-LD: `WebPage` + `ItemList` (4 Sorten) + `FAQPage` **nur** für die auf der Seite sichtbaren
   Akkordeon-Fragen + `BreadcrumbList`.
4. Title/Meta: „Teebomben kaufen – Was sind Teebomben? | GoSipTea" + Beschreibung mit USP.
5. Interne Verlinkung (Hub & Spoke): Startseite `#teebombe`-CTA, Sortiment-Konzept-CTA, Footer-„TeeBombe",
   Nav-Sortiment-Unterpunkt → alle auf `teebomben.html`; Landingpage verlinkt auf die 4 Produktseiten (Sprint 2)
   bzw. bis dahin auf die Kategorie-Ansicht.

**Abnahme:** Seite komplett ohne JS lesbar (Test mit `curl`/JS-off) · alle 7 Fragen mit erster-Satz-Antwort ·
JSON-LD parst und entspricht sichtbarem Text · Mobile-QA 390px ohne Overflow · bestehende Seiten unverändert.

## Sprint 2 — Statische Produktseiten TeeBomben + Product-Schema (5–7 h)

**Ziel:** Die 4 TeeBomben für generative Crawler vollständig sichtbar machen (Preis, Zutaten, Bilder).

1. Generierung von `produkt/teebombe-chai-latte.html`, `…-matcha.html`, `…-chai-latte-protein.html`,
   `…-matcha-protein.html`: vollständige statische Fläche (Beschreibung, Geschmacksnoten, Zutaten,
   Größe, **Preis 4,90/5,50 €**, Koffein, Zubereitung, Herkunfts-/Plan-Hinweise, Bilder mit Alt-Texten).
2. JSON-LD je Seite: `Product` (name, image, description, brand→Organization, `Offer` mit price/priceCurrency/
   availability, sku) + `BreadcrumbList` (Startseite → Teebomben → Produkt) + eigenes Canonical.
3. Verlinkung umschalten: JS-Karten (shop.js `buildCard`) verweisen für die 4 TeeBomben auf die statischen
   Seiten; `produkt.html?id=…` bleibt als Fallback für alle anderen Produkte und Alt-Links erreichbar.
4. Sitemap: + 5 URLs (Landingpage + 4 Produktseiten).

**Abnahme:** `curl` einer Produktseite zeigt Preis+Zutaten im HTML · Product-Schema valide & deckungsgleich
mit sichtbaren Infos · keine toten Links (alle alten `produkt.html?id=…` funktionieren weiter) · Mobile-QA.

## Sprint 3 — Schema-Anreicherung & Markenkonsolidierung (2–3 h)

**Ziel:** Die Marke als „Marke für besondere Teeprodukte, insbesondere Teebomben" maschinenlesbar verankern.

1. `Organization` (index.html): `slogan` („Tee, der verbindet."), Description mit TeeBombe-USP,
   `hasOfferCatalog` (4 Bomben mit Preisen + Kategorien), `sameAs` bleibt. „Studentisches Projekt" bleibt
   enthalten (Ehrlichkeit) und wird um die Markenstory ergänzt.
2. `sortiment.html` ItemList: `url` je ListItem (TeeBomben → statische Produktseiten, übrige →
   `produkt.html?id=…`).
3. Kanonische Markenformulierung (Marke + USP + Plan-Kontext) konsistent einziehen: Meta-Descriptions von
   index/sortiment/teebomben, Über-uns-Anklang, Landingpage-Intro. Gattungs- und Markenname doppeln:
   „Teebomben (die TeeBombe von GoSipTea)".

**Abnahme:** alle JSON-LD-Blöcke parsen · keine Widersprüche Schema↔sichtbarer Text · Description-Änderungen
nur wo geplant (Diff-Review).

## Sprint 4 — Tests, Validierung & Abschluss-Doku (2–3 h)

**Ziel:** Nachweis, dass GEO umgesetzt ist und bestehendes SEO unangetastet blieb.

1. robots.txt live testen (Fetch + Syntax).
2. Sitemap: jede URL HTTP 200 + Canonical-Übereinstimmung.
3. Strukturierte Daten: alle Blöcke maschinell parsen, Pflichtfelder prüfen (Product: name/image/offers/price).
4. Mobile-Darstellung: Screenshots Landingpage, Produktseite, Startseite (390px, Overflow-Check).
5. Interne Links: Crawl-Script über alle Seiten → keine 404s, keine verwaisten neuen Seiten.
6. SEO-Regression: Titles/Descriptions/Canonicals/OG aller Bestandsseiten vs. Baseline-Commit vergleichen.
7. Dokumentation: `docs/GEO-UMSETZUNG.md` (umgesetzt vs. offen), Worklog, Zip, Push.

**Abnahme:** Prüfliste komplett grün · Doku gepusht.

---

## Erfolgsmessung (nach Umsetzung)

- **Test-Protokoll**: wöchentlich dieselben Queries in einem frischen ChatGPT-Chat stellen und Ergebnisse
  notieren: „Teebomben kaufen", „Was sind Teebomben?", „Besondere Teegeschenke", „Außergewöhnliche
  Teeprodukte", „Innovative Geschenkideen für Teeliebhaber", „Chai Latte ohne Aufwand".
- Realistischer Horizont: OAI-SearchBot braucht einige Wochen bis neu gecrawlt/repräsentiert wird;
  Subdomain (`gamerio2904.github.io`) limitiert die Markenautorität — **eigene Domain** als Roadmap-Empfehlung.
- Kein Garantieanspruch: generative Engines versprechen keine Zitate; wir maximieren nur Auffindbarkeit,
  Struktur und Zitierfähigkeit (klare Fakten, Preise, Frage-Antwort-Paare).

## Bewusst außerhalb des Scopes

- Eigene Domain / Umzug · echter Shop (Zahlung, Bestellung) · gefakte Bewertungen/Ratings (Richtlinien!) ·
  Server-Logs (auf GitHub Pages nicht verfügbar) · Neugestaltung von Design/Branding (ausdrücklich ausgeschlossen).

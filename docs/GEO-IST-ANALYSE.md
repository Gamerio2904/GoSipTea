# GoSipTea — GEO-Ist-Analyse (Generative Engine Optimization)

> Stand: 08.12.2026 · Basis: Commit `fae3bcc` · Diese Analyse ist die Grundlage für den [Sprint-Plan](GEO-SPRINT-PLAN.md).
> Ziel: GoSipTea soll in ChatGPT & Co. zu Queries wie „Teebomben kaufen", „Was sind Teebomben?",
> „Besondere Teegeschenke", „Außergewöhnliche Teeprodukte" auffindbar und empfehlbar sein.

## 1. Technische Zugänglichkeit (Crawling)

| Prüfpunkt | Befund | Bewertung |
|---|---|---|
| `robots.txt` | vorhanden: `User-agent: * Allow: /` + Sitemap-Verweis | ✅ OK, aber OAI-Bots (OAI-SearchBot, ChatGPT-User, GPTBot) nur **implizit** erlaubt — nicht ausdrücklich dokumentiert |
| Meta-Robots | alle Seiten `index,follow` | ⚠️ `404.html` und `kasse.html` (Demo-Checkout) sind indexiert — sollten `noindex,follow` sein |
| Öffentliche Erreichbarkeit | alle Seiten über GitHub Pages erreichbar | ✅ |
| `sitemap.xml` | 13 URLs, korrekte Basis `https://gamerio2904.github.io/GoSipTea/` | ⚠️ `lastmod` überall 06.11. (stark veraltet), statisch gepflegt, keine Teebomben-Landingpage / Produktseiten (existieren noch nicht) |
| Canonical-Tags | auf allen statischen Seiten sauber, selbst-referenzierend | ✅ / ⚠️ `produkt.html` hat **ein** Canonical für alle 24 Produkte (`?id=…` kollabieren darauf) |
| Einheitliche URLs | durchgehend `https://gamerio2904.github.io/GoSipTea/…`, keine www-Varianten, kein CNAME | ✅ |

## 2. Strukturierte Daten (JSON-LD, pro Seite 1 Block mit `@graph`)

| Vorhanden | Seite(n) |
|---|---|
| `Organization` (name, url, logo, description, sameAs→Instagram) + `WebSite` | index.html |
| `FAQPage` mit 8 Question/Answer | service.html — **alle 8 Fragen sind sichtbar** im Akkordeon ✓ (Regel „Schema nur bei sichtbaren FAQs" erfüllt) |
| `CollectionPage` + `ItemList` (24 ListItems, **nur name, keine url**) | sortiment.html |
| `ItemList` | fruechtetee.html, schwarztee.html |
| `Product` + `Offer` + `Brand` (nur Adventskalender) | christmas/index.html |
| `BreadcrumbList` | agb, datenschutz, impressum, kasse, produkt (nur Template-Ebene) |
| `Blog` + `BlogPosting` | sip-talk.html |
| `AboutPage` / `WebPage` | ueber-uns / nachhaltigkeit |
| OG-Tags (7 je Seite) | alle Seiten |

**Lücken:**
- 🔴 **Kein `Product`-Schema für die 4 TeeBomben** (nur der Adventskalender hat eines).
- 🔴 **Produktdaten werden per JavaScript gerendert**: `produkt.html` enthält im `<main>` nur ~314 Zeichen statischen Text (Breadcrumbs + „gibt es (noch) nicht"-Fallback). **OAI-SearchBot führt kein JS aus** → Preise, Zutaten, Beschreibungen der TeeBomben sind für generative Engines unsichtbar.
- `sortiment`-ItemList ohne `url` pro Produkt; `Organization` ohne `slogan`/Angebotssicht auf die TeeBomben.

## 3. GEO-Content „Teebomben"

- TeeBombe-Inhalte existieren: Startseite `#teebombe` (Spotlight-Sektion), Sortiment-Konzept-Sektion `#teebomben-konzept`, Weihnachtsseite, 4 JS-gerenderte Karten.
- **Keine eigene, statische Landingpage** zum Thema; keine Frage-Antwort-Struktur („Was sind Teebomben?", „Wie funktionieren Teebomben?" …), kein expliziter „kaufen"-Bezug, kein Vergleich zum klassischen Tee.
- Die 7 Ziel-Fragen des Projekts sind aktuell nirgends als H2+Frag-Antwort-Block abgedeckt.

## 4. Markeninformationen

- Konsistente Schreibweise „TeeBombe" (Marke) / „Teebomben" (Gattung) in Titeln, Descriptions, Schemas.
- Organization-Description enthält den ehrlichen „studentisches Projekt"-Kontext — soll erhalten bleiben und von der Markenstory („moderne Teemarke, TeeBombe als USP") umrahmt werden.
- Meta-Titles/-Descriptions vorhanden und konkurrenzlos zwischen den Seiten (kein Duplicate-Content-Muster erkennbar).

## 5. Grenzen / Nicht messbar von hier

- GitHub Pages liefert keine Server-Logs → OAI-SearchBot-Crawls nicht nachweisbar; Erfolgsmessung nur über manuelle ChatGPT-Test-Queries (Protokoll im Sprint-Plan, Sprint 4).
- Eigenen Domain-Umzug (`gosiptea.de` o. ä.) wäre der stärkste Einzelhebel für Markenerkennung — außerhalb dieses Auftrags, als Roadmap-Empfehlung dokumentiert.
- Keine echten Bewertungen → **bewusst keine `AggregateRating`-Schemas** (würden Richtlinien verletzen).

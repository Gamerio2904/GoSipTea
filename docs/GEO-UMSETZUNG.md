# GoSipTea — GEO-Umsetzung (Sprints 0–4, Stand 08.12.2026)

> Umsetzung gemäß [GEO-SPRINT-PLAN.md](GEO-SPRINT-PLAN.md) · Validierung: `scripts/geo_validate.py`
> (68 Checks, 0 Fehler) · Mobile-QA 390px ohne Horizontal-Overflow · SEO-Regression: 13/13
> Bestandsseiten mit unveränderten Titles/Descriptions/Canonicals/OG-Feldern.

## Sprint 0 — Technisches Fundament ✅

| Maßnahme | Umsetzung |
|---|---|
| robots.txt OAI-Bots | Explizite `Allow: /`-Blöcke für **OAI-SearchBot, ChatGPT-User, GPTBot** ergänzt; zusätzlich Google-Extended, PerplexityBot, ClaudeBot. `User-agent: *` und Sitemap-Zeile unverändert; nichts wird blockiert |
| 404.html | `noindex,follow`, Canonical entfernt |
| kasse.html | `noindex,follow` (Demo-Checkout aus dem Index) |
| sitemap.xml | Wird jetzt vom Build generiert (`build.py`): **18 URLs**, `lastmod` = Build-Datum (nicht mehr 06.11.), enthält Landingpage + 4 Produktseiten |
| llms.txt | Neu: Maschinen-Zusammenfassung der Marke, der 4 Sorten mit Preisen/URLs, wichtiger Seiten + Ehrlichkeits-Hinweis |

## Sprint 1 — Teebomben-Landingpage ✅

- **Neu: `teebomben.html`** (32 KB, statisch ohne JS lesbar) im bestehenden Design:
  alle 7 Ziel-Fragen als H2 mit direkter Erstantwort (Was sind Teebomben? · Wie
  funktionieren sie? · Was macht die GoSipTea-TeeBombe besonders? · Welche Geschmacksrichtungen?
  · Wo kaufen? · Geschenkidee? · Zubereitung) + Vergleichstabelle „TeeBombe vs. Teebeutel/loser Tee"
  + **6 sichtbare FAQ** (`<details>`-Akkordeon) + ehrlicher Demo-Shop-Hinweis.
- Title/Meta: „Teebomben kaufen – Was sind Teebomben? | GoSipTea".
- JSON-LD: `WebPage` + `ItemList` (4 Sorten mit Produkt-URLs) + `FAQPage` (**Schema-Texte ==
  sichtbare Details-Texte**, automatisch aus derselben Datenquelle generiert) + `BreadcrumbList`.
- Interne Links umgeschaltet (Hub & Spoke): Startseite `#teebombe`-CTA, Sortiment-Konzept-CTA,
  Footer „Teebomben (TeeBombe)", Nav-Sortiment-Unterpunkt → alle auf `teebomben.html`.

## Sprint 2 — Statische Produktseiten ✅

- **Neu: `teebombe-chai-latte.html`, `teebombe-matcha.html`, `teebombe-chai-latte-protein.html`,
  `teebombe-matcha-protein.html`** — vollständige statische Fläche: Beschreibung, Noten, Preis
  (4,90/5,20/5,50/5,80 €), Größe, Zutaten, Koffein, Zubereitung (Temp/Zeit/Menge), Herkunfts- und
  Plan-Hinweise, zwei Bilder mit Alt-Texten, funktionsfähiger `data-add`-Warenkorb-Button,
  „Weitere Sorten"-Karten.
- JSON-LD je Seite: `Product` (name, description, image, sku, brand, `Offer` mit price/priceCurrency/
  availability InStock/url, itemCondition) + `BreadcrumbList` (Startseite → Teebomben → Produkt).
  Schema ↔ sichtbarer Text aus derselben Datenquelle (`TB_PRODUCTS` in pages_core.py).
- Abweichung vom Sprint-Plan (dokumentiert): Seiten liegen **flach im Root** (`teebombe-*.html`
  statt `produkt/…`) — der Site-Generator arbeitet durchgehend mit relativen Links ohne Prefix-
  System; Root-Ebene vermeidet Header/Footer/Link-Brüche. Nutzen identisch.
- Verlinkung: `shop.js` nutzt jetzt `p.page` (Karten der 4 TeeBomben verweisen auf die statischen
  Seiten, geprüft: Index-Karte → `teebombe-chai-latte.html`); `products.js` hat `page`-Felder;
  `produkt.html?id=…` bleibt als Fallback für alle Produkte erreichbar (kein Link-Bruch).

## Sprint 3 — Schema & Marke ✅

- `Organization`: `slogan` („Tee, der verbindet."), erweiterte Description mit TeeBombe-USP
  („Teebomben: Tee- und Getränkepulver in einer Hülle aus gepresstem Bio-Zucker"),
  `hasOfferCatalog` mit 4 Sorten inkl. Preisen/URLs, `sameAs` bleibt.
- Sortiment-`ItemList`: alle 24 ListItems jetzt mit `url` (TeeBomben → statische Seiten,
  Rest → `produkt.html?id=…`), datengetrieben statt hardcodierter Namensliste.
- Markenformulierung „Teebomben (die TeeBombe von GoSipTea)" konsistent auf Landingpage,
  Produktseiten, Nav/Footer und in Schemas; Ehrlichkeits-Kennzeichnungen (studentisches Projekt,
  Bio-Zertifizierung geplant) auf allen neuen Seiten erhalten.

## Sprint 4 — Tests ✅

| Prüfung | Ergebnis |
|---|---|
| JSON-LD parsebar auf allen 19 Seiten | ✅ |
| FAQ-Schema == sichtbare FAQ-Texte (6/6) | ✅ |
| Product/Offer-Pflichtfelder + Preis im sichtbaren Text (4/4) | ✅ |
| robots.txt OAI-Blöcke + Sitemap-Zeile | ✅ |
| Sitemap 18 URLs, alle Ziele existieren, lastmod aktuell | ✅ |
| noindex kasse/404, 404 ohne Canonical, Index-Canonical unverändert | ✅ |
| Interne Links: keine toten Ziele (alle Seiten, relative hrefs) | ✅ |
| Mobile 390px: teebomben.html, Produktseiten, index, sortiment ohne Horizontal-Overflow | ✅ (2 Overflow-Ursachen gefixt: Compare-Tabelle umbrochen, Spec-Grid mit `minmax(0,1fr)`) |
| SEO-Regression Titles/Descriptions/Canonicals/OG (13 Bestandsseiten vs. Baseline ed76f15) | ✅ 13/13 identisch |
| Warenkorb-Button auf statischen Seiten funktionsfähig (data-add delegiert) | ✅ |

**Versionierung**: css/js auf `?v=15` (styles.css + products.js + shop.js geändert).

## Offen / Roadmap

- Eigene Domain statt GitHub-Subdomain (stärkster Einzelhebel für Markenerkennung).
- Statische Seiten für die übrigen 20 Produkte (aktuell JS-Detailseite — für TeeBomben als USP priorisiert).
- Erfolgsmessung: wöchentliches ChatGPT-Test-Query-Protokoll („Teebomben kaufen", „Was sind
  Teebomben?", „Besondere Teegeschenke", „Außergewöhnliche Teeprodukte", „Innovative Geschenkideen
  für Teeliebhaber", „Chai Latte ohne Aufwand") — OAI-SearchBot braucht einige Wochen für Erst-Crawl
  und Repräsentation; Server-Logs sind auf GitHub Pages nicht einsehbar.
- Search Console / Bing Webmaster: Sitemap-Submission manuell empfohlen (Zugangsdaten liegen
  außerhalb dieses Auftrags).

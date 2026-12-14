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

## Seobility-Audit (08.12., Startseite) — Befunde & Fixes

Audit-Screenshot-Ergebnisse (Score 71%, „Links 35%") aufgenommen und behoben; Validierung auf
**93 Checks / 0 Fehler** erweitert (inkl. „keine dynamischen internen Links", H1-/Desc-Längen,
Desc-Wort-Abgleich, Kategorieseiten-Checks). Build + Mobile-QA 390px: overflow-frei.

| Seobility-Befund | Schwere | Fix |
|---|---|---|
| Interne Links mit dynamischen URL-Parametern (`sortiment.html?cat=…`) | **kritisch** | **6 neue statische Kategorie-Landingpages** (kraeutertee, gruentee, chai, spezialitaeten, specials, sets — jeweils mit Empfehlungs-Block, Tee-Finder-CTA, ItemList-CollectPage-Schema); alle Nav-/Footer-/Karten-/Christmas-Links umgestellt. Startseite jetzt **0** param-Links |
| Meta-Description zu lang (1363 px > 990 px) | orange | Index-Desc 247 → **157 Zeichen**, Wörter mit sichtbarem Text abgeglichen (automatisierter Check: alle Desc-Wörter im Seitentext) |
| H1 zu kurz (18 Zeichen) | orange | „Tee, der verbindet." → **„Tee, der verbindet: Bio-Tee & die TeeBombe"** (42 Zeichen) |
| Wörter aus Beschreibung/H1 nicht im Text | orange | Desc-Wort-Abgleich-Check eingeführt; Desc formuliert nur Wörter, die auf der Seite stehen |
| Verhältnis Überschriften zu Text | orange | Footer h4 → p.footer__title (−3), Kategorien-Karten h3 → p.cat-card__name (−9); H1/H2-Struktur unverändert |
| Christmas-Subpage: `?cat=`-Links + CSS `?v=14` | (Folge-Fix) | christmas/index.html auf teebomben.html & Co. umgestellt, v15 |

**Bewusst offen (dokumentiert):**
- `produkt.html?id=…` bleibt JS-Detailseite für die 20 Nicht-TeeBomben-Produkte (Nav whitelist im
  Validator). Roadmap: statische Produktseiten für alle Tees beseitigen auch diese Links.
- „Subdomain"-Hinweis (duckdns.org) + fehlende Backlinks sind Code-unabhängig: eigentliche Lösung
  ist eine echte Domain (z. B. gosiptea.de) und echte Verlinkungen (HHN-Projektseiten, Prof-Website,
  Partner-Erwähnungen) — für den Demo-Shop nicht umsetzbar.
- „Bold-Tags"-Mini-Hinweis (Anteil fett markierten Texts): bewusst nicht synthetisch aufgedickert.
- Bewertung „zu viele CSS/JS-Ressourcen": die 5 Skripte sind bewusste Trennung (products/cart/shop/
  tea-finder/main) — für ein Lernprojekt vertretbar, kombinieren später möglich.

## Seobility-Audit (08.12., Startseite) — Befunde & Fixes

Audit-Screenshots (Score 71 %, „Links 35 %") ausgewertet; Validierung auf 94 Checks / 0 Fehler
erweitert (u. a. „keine dynamischen internen Links", H1-/Desc-Längen, Desc-Wort-Abgleich).

| Seobility-Befund | Schwere | Fix |
|---|---|---|
| Interne Links mit dynamischen URL-Parametern (`sortiment.html?cat=…`) | **kritisch** | **6 neue statische Kategorie-Landingpages** (kraeutertee, gruentee, chai, spezialitaeten, specials, sets — mit Empfehlungs-Block, Tee-Finder-CTA, CollectionPage+ItemList-Schema); alle Nav-/Footer-/Karten-/Christmas-Links umgestellt. Startseite jetzt **0** param-Links |
| Meta-Description zu lang (1363 px > 990 px) | orange | Index-Desc 247 → **157 Zeichen**, Wörter mit sichtbarem Text abgeglichen (automatisierter Check) |
| H1 zu kurz (18 Zeichen) | orange | „Tee, der verbindet." → **„Tee, der verbindet: Bio-Tee & die TeeBombe"** (42 Zeichen) |
| Wörter aus Beschreibung/H1 nicht im Text | orange | Desc-Wort-Abgleich-Check; Desc formuliert nur Wörter, die auf der Seite stehen |
| Verhältnis Überschriften zu Text | orange | Footer h4 → p.footer__title (−3), Kategorien-Karten h3 → p.cat-card__name (−9) |
| Christmas-Subpage: `?cat=`-Links + alte CSS-Version | Folge-Fix | auf statische Kategorieseiten umgestellt, Cache-Version aktualisiert |

**Bewusst offen:** `produkt.html?id=…` bleibt JS-Detailseite für die 20 Nicht-TeeBomben-Produkte
(Roadmap: statische Produktseiten); „Subdomain"-Hinweis + Backlinks sind Code-unabhängig (echte
Domain wie gosiptea.de + echte Verlinkungen); Bold-Tags-Hinweis nicht synthetisch aufgedickert;
die 5 getrennten JS-Dateien sind für ein Lernprojekt vertretbar.

## Mockup-Sync (07./08.12.) — Design-Vorgaben aus den Screenshots

Heatmap-Screenshots ausgewertet (Heatmaps ignoriert), sichtbare Änderungen nachgebaut:

- **Hero**: „Tee-Finder in 30 Sekunden →" als großer grüner Button (`.btn--finder`, Marken-Grün,
  volle Inhaltsbreite) statt des kleinen Textlinks.
- **Werte-Sektion**: 4 neue Piktogramme im gefüllten Mockup-Stil (Hände+Blatt / Handschlag+Herz /
  Lupe+Blatt / Community) + die kürzeren Texte aus dem Bild („100 % biologischer Anbau…",
  „Faire Partnerschaften…", „Vollständige Rückverfolgbarkeit…", „Gemeinsame Momente…").
- **Deal-Karte „20 % Rabatt"**: grüne Karte (`.deal-card--green`) mit hellem Button
  „Tees entdecken →" (statt Ghost); Deals-Lead auf Mockup-Text („…neue Tee-Sorten…").
- Bereits im Bild-Match (kein Change): Nav-Punkt „Tee-Finder", Quiz-Fragen/-Chips,
  „Schritt X von 3"-Labels, „zwei Tassen" im Adventskalender-Text.
- Cache-Version auf `?v=16` gehoben (CSS + JS geändert).

**Lektion für das Team:** „Add files via upload"-Commits mit alten Zip-Inhalten können neueren
Stand überschreiben. Website-Änderungen daher immer über die Generatoren (`scripts/sitegen/`) +
Commit/Push laufen lassen, nicht per Zip-Upload — und nach Uploads kurz `geo_validate.py` laufen
lassen.

## Search-Console-Fixes (08.12., Product-Snippets & Domain-Konsistenz)

**1. 4 ungültige Product-Elemente (TeeBombe Chai Latte / Matcha / Matcha Protein / Chai Latte
Protein, erkannt beim Crawl der Startseite):** Ursache — die Products hingen nested als
`hasOfferCatalog → Offer → itemOffered → Product` im Organization-Schema und trugen kein eigenes
`offers`. Behoben: jedes Product trägt jetzt ein vollständiges `offers`-Objekt
(`@type: Offer`, `price`, `priceCurrency: EUR`, `availability: InStock`,
`itemCondition: NewCondition`, `url`) — im Index-Catalog und auf den 4 statischen Produktseiten
(dort zusätzlich `url` auf Product-Ebene). Die Preisangaben sind automatisch mit den Shop-Preisen
abgeglichen (neuer Validator-Check). Die „abgeschnittene" URL bei TeeBombe Matcha Protein war ein
Anzeige-Effekt der Search Console — alle URLs sind vollständig (Validator prüft Start/Pfad/Endung
`.html`); nach dem Fix sollte das Item in der Search Console nach „Seiten validieren" grün werden.

**2. Domain-Konsistenz:** Scan bestätigt — **0** Referenzen auf `gamerio2904.github.io` in
HTML/JSON-LD/Sitemap/llms.txt/webmanifest; `CNAME` = `gosiptea.duckdns.org`; Canonicals/og:url
durchgängig auf `https://gosiptea.duckdns.org/`; interne Links sind relativ (domainsafe).
robots.txt blockiert keine wichtigen Seiten (`Allow: /` für `*`, OAI-SearchBot, ChatGPT-User,
GPTBot; Sitemap-Zeile auf der Custom Domain), `noindex` nur bewusst auf kasse.html/404.html.

**3. llms.txt aktualisiert:** neu aufgenommen — Tee-Finder, Probierpakete & Geschenksets, die
8 statischen Kategorie-Landingpages, Service & Kontakt sowie der Adventskalender mit Preisangabe.

**Validierung: 103 Checks / 0 Fehler** (neu: OfferCatalog-Products, embedded offers + URL-
Vollständigkeit auf Index und 4 Produktseiten, Schema-Preise == Shop-Preise, llms.txt-Abdeckung,
CNAME).

**Noch manuell in der Search Console (Team):** ① Sitemap `https://gosiptea.duckdns.org/sitemap.xml`
unter „Sitemaps" eintragen. ② Für die 4 Product-Items „Seiten validieren" anstoßen (Fix ist
deployed). ③ URL-Prüfung für `/` erneut ausführen.

## Feedback-Fixes v17 (14.12., Startseite & Teebomben)

Startseite: Hero-Tee-Finder als große grüne Pille (`.btn--finder`, fehlte im CSS); Teebomben-Band im
Dark-Theme dunkel statt hellgrün (weiße Überschrift unlesbar); Bestseller-Tag jetzt auf allen 4
Bestseller-Karten (badge-Flag ergänzt); Werte-Icons 72 px und mittig; Deal-Karten-Stile getauscht
(Tee-Set-Deal grün, 20 %-Rabatt hellgrün, Buttons angepasst); Newsletter-„Danke" erst nach Absenden
(`.news__ok[hidden]` gegen display:flex-Override). Navigation: Sortiment-Dropdown ohne „entdecken"
und ohne „(Teebomben)"-Klammer; Specials-Dropdown ohne Adventskalender-2026-Link.
Teebomben-Seite: Schritte-Karten auf hellem Grund jetzt mit dunkler Schrift statt Weiß-auf-Weiß,
Dark-Theme-Anpassung fürs Band, Bild-Hover-Swap wie bei den Teesorten (img2 auf allen 4 Bomben,
statische Karten + Sortiment).
Winter Edition: Online-Türchen-Grid („Unser online Adventskalender") entfernt — der verkaufbare
Tee-Adventskalender 2026 bleibt voll erhalten; Head/Captions/og:description/Product-Schema an den
verbleibenden Inhalt angepasst. Cache v16 → v17.
Validierung: 114 Checks / 0 Fehler (neu: 11 v17-Checks). Visuelle QA mit 7 Browser-Screenshots
(light + dark, Interaktionstest Newsletter).

## Feedback-Fixes v18 (14.12., Screenshots-Runde 2)

Umbenennung: Specials-Nav, Footer, Breadcrumb und die christmas-Seite heißen jetzt „Adventskalender"
statt „Winter Edition" (Titel/og-Title ohne Winter-Präfix, Hero-Eyebrow „Adventskalender 2026",
Deals-Button „Adventskalender entdecken", TB-FAQ-Link, Produkt-Badge „Teil des Winter-Sortiments").
Startseite: Teebomben-Band-Überschrift creme (#ecd9b8) statt weiß; Tee-Finder-Antwort-Buttons
aller drei Fragen weiß mit grüner Schrift (aktiv: grüner Ring); Deal-Karten endgültig —
Weihnachtsdeal weißes Rechteck mit grüner Schrift, Aktionsrabatt 20 % tannengrün mit weißer Schrift.
Teebomben-Bilder: alle 8 (4 Sorten + offen/in-Tasse/spotlight) neu generiert, konsistenter
Travertin-Studio-Look, alte Versionen in der Git-Historie. Cache v18.
Validierung 118 Checks / 0 Fehler; 4 Browser-Screenshots (Deals, Quiz, Band, Bilder).

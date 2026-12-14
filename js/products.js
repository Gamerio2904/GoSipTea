/* ==========================================================================
   GoSipTea — Teekatalog (Deutsch)
   Zentrale Datenquelle für Produktkarten, Filter, Detailseiten,
   Warenkorb und Tea-Finder.
   Hinweis: Studentisches Projekt der Hochschule Heilbronn — Preise, Produkte und
   Zertifizierungen sind ohne realen Anspruch.
   Preissystem: zugänglich, Tees ab 4,50 €.
   ========================================================================== */

const GOSIP = {
  /* ------------------------------------------------------------------ */
  /* Kategorien                                                          */
  /* ------------------------------------------------------------------ */
  categories: [
    {
      id: "fruechtetee",
      name: "Früchtetee",
      tagline: "Sonnenreife Früchte, sanft und ohne Koffein",
      desc: "Fruchtige Kompositionen aus Beeren, Apfel und Hibiskus. Der unkomplizierte Genuss für den ganzen Tag, der jede Ziehzeit verzeiht.",
      img: "assets/img/teas/berry-balance.jpg",
      img2: "assets/img/teas2/berry-balance.jpg",
      landing: "fruechtetee.html"
    },
    {
      id: "kraeutertee",
      name: "Kräutertee",
      tagline: "Blüten, Kräuter & eine Tasse Ruhe",
      desc: "Kamille, Rooibos und frische Minze: koffeinfreie Kräuterkompositionen für ruhige Momente und den Abend.",
      img: "assets/img/teas/moonlight-chamomile.jpg",
      img2: "assets/img/teas2/moonlight-chamomile.jpg",
      landing: ""
    },
    {
      id: "schwarztee",
      name: "Schwarztee",
      tagline: "Klassiker mit Charakter & mildem Finale",
      desc: "Assam, Earl Grey und weiche Kompositionen: klassische Schwarztees mit vollmundigem Aroma und glaubwürdiger Herkunft.",
      img: "assets/img/teas/golden-harmony.jpg",
      img2: "assets/img/teas2/golden-harmony.jpg",
      landing: "schwarztee.html"
    },
    {
      id: "gruentee",
      name: "Grüntee",
      tagline: "Frisch, klar & vegetal",
      desc: "Sanft gedämpfte und panasenröstige Grüntees, von grasig-frischem Sencha bis blumigem Jade-Tee.",
      img: "assets/img/teas/jade-whisper.jpg",
      img2: "assets/img/teas2/jade-whisper.jpg",
      landing: ""
    },
    {
      id: "chai",
      name: "Gewürztee & Chai",
      tagline: "Warme Würze, goldene Momente",
      desc: "Zimt, Kardamom und Nelke für würzige Chai-Kompositionen, pur oder mit Milch und Honig geköchelt.",
      img: "assets/img/teas/forest-ember-chai.jpg",
      img2: "assets/img/teas2/forest-ember-chai.jpg",
      landing: ""
    },
    {
      id: "spezialitaeten",
      name: "Tee-Spezialität",
      tagline: "Oolong & Matcha für Entdecker",
      desc: "Handgerollte Oolongs und Steinmühle-Matcha: besondere Tees für alle, die tiefer eintauchen möchten.",
      img: "assets/img/teas/midnight-oolong.jpg",
      img2: "assets/img/teas2/midnight-oolong.jpg",
      landing: ""
    },
    {
      id: "specials",
      name: "Specials",
      tagline: "Saisonale Editionen, jetzt winterlich",
      desc: "Unsere saisonalen Sondereditionen: Im Winter würzige Festtagstees – je nach Saison auch Halloween- oder Silvester-Editionen.",
      img: "assets/img/xmas/goldener-bratapfel.jpg",
      img2: "assets/img/teas2/goldener-bratapfel.jpg",
      landing: ""
    },
    {
      id: "sets",
      name: "Probierpaket & Geschenkset",
      tagline: "Zum Kennenlernen & Verschenken",
      desc: "Vom Festtags-Probierpaket bis zum Tee-Adventskalender: sorgfältig zusammengestellte Sets für gemeinsame Teemomente.",
      img: "assets/img/new/geschenkset.jpg",
      img2: "assets/img/xmas/festtags-probierpaket.jpg",
      landing: ""
    },
    {
      id: "teebomben",
      name: "TeeBombe",
      tagline: "Tee in der Zuckerhülle",
      desc: "Tee- oder Getränkepulver in einer Hülle aus gepresstem Bio-Zucker. In heißem Wasser aufgelöst entsteht eine volle Tasse – ganz ohne Löffeln und ohne zusätzliche Süße.",
      img: "assets/img/teabomben/chai-latte-offen.jpg",
      img2: "assets/img/teabomben/matcha.jpg",
      landing: ""
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Produkte                                                            */
  /* ------------------------------------------------------------------ */
  products: [
    /* --- Früchtetee --------------------------------------------------- */
    {
      id: "berry-balance",
      name: "Berry Balance",
      cat: "fruechtetee",
      price: 5.9,
      size: "80 g · ca. 40 Tassen",
      caffeine: "none",
      intensity: 2,
      tastes: ["fruchtig", "mild"],
      notes: "Brombeere, Holunderbeere, Bratapfel, zarte Hibiskus-Frische",
      desc: "Komponiert für ausgeglichene Nachmittage. Sonnengereifte Beeren und weicher Bratapfel auf einer sanften Hibiskusbasis, fruchtig, aber nie zu herb oder zu süß. Die mittlere Intensität verzeiht jede Ziehzeit. Drei Minuten oder sieben, die Tasse bleibt geschmeidig. Der unkomplizierte Weg, eine neue Sorte ganz ohne böse Überraschung auszuprobieren.",
      ingredients: ["Apfelstücke", "Hibiskusblüten", "Hagebutten", "Brombeeren", "Holunderbeeren", "natürliches Beeren-Aroma"],
      brew: { temp: "100 °C", time: "5–7 Min.", amount: "1 gehäufter TL pro Tasse (250 ml)" },
      origin: "Komposition aus dem GoSipTea Atelier · Hibiskus aus Ägypten, Beeren aus Ceylon",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: "mia",
      badge: "Bestseller",
      img: "assets/img/teas/berry-balance.jpg",
      img2: "assets/img/teas2/berry-balance.jpg"
    },
    {
      id: "berry-sunset",
      name: "Berry Sunset",
      cat: "fruechtetee",
      price: 4.9,
      size: "100 g · ca. 50 Tassen",
      caffeine: "none",
      intensity: 1,
      tastes: ["fruchtig", "mild"],
      notes: "Hagebutte, Himbeere, Hibiskus, sommerliche Sonnenröte",
      desc: "Rubinrot leuchtender Früchtetee mit weicher Himbeere und sonnengereifter Hagebutte. Sanft im Abgang, fruchtig in der Nase. Der unbeschwerte Sommerbecher für die Pause zwischen zwei Terminen oder gemeinsame Nachmittage auf dem Balkon.",
      ingredients: ["Hagebutten", "Hibiskusblüten", "Apfelstücke", "Himbeeren", "Rote-Bete-Raspeln", "natürliches Himbeer-Aroma"],
      brew: { temp: "100 °C", time: "5–8 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Komposition aus dem GoSipTea Atelier · Hagebutte aus Polen",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/new/berry-sunset.jpg",
      img2: "assets/img/teas2/berry-sunset.jpg"
    },
    {
      id: "goldener-bratapfel",
      name: "Goldener Bratapfel",
      cat: "specials",
      price: 5.5,
      size: "80 g · ca. 40 Tassen",
      caffeine: "none",
      intensity: 1,
      tastes: ["fruchtig", "mild"],
      notes: "Bratapfel, Zimtstange, Vanilleblüte, flüssiger Honig",
      desc: "Der Duft des Ofens in einer Tasse. Weiche Apfelstücke, zarte Zimtwärme und ein Hauch Vanille. So gemütlich wie ein Spaziergang durch den Herbstmarkt, und er verzeiht großzügig jede Ziehzeit.",
      ingredients: ["Apfelstücke", "Zimtstücke", "Rote-Bete-Raspeln", "Hagebutten", "Vanillestücke", "natürliches Aroma"],
      brew: { temp: "100 °C", time: "6–8 Min.", amount: "1 gehäufter TL pro Tasse (250 ml)" },
      origin: "Komposition aus dem GoSipTea Atelier · Äpfel aus dem Alten Land",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/xmas/goldener-bratapfel.jpg",
      img2: "assets/img/teas2/goldener-bratapfel.jpg"
    },

    /* --- Kräutertee ---------------------------------------------------- */
    {
      id: "moonlight-chamomile",
      name: "Moonlight Chamomile",
      cat: "kraeutertee",
      price: 5.9,
      size: "60 g · ca. 30 Tassen",
      caffeine: "none",
      intensity: 1,
      tastes: ["mild", "kräuterig"],
      notes: "Honigapfel, weiche Blüten, Wiesenkräuter, goldene Ruhe",
      desc: "Handgepflückte Kamillenblüten in goldener Tinktur mit Honigapfel in der Nase, weichen Wiesenkräutern am Gaumen und einem Abgang wie eine abendliche Decke. Der klassische Ruhe-Tee, ehrlich, mild und ohne Koffein.",
      ingredients: ["Kamillenblüten", "Apfelstücke", "Melisse", " Lindenblüten", "natürliches Honig-Aroma"],
      brew: { temp: "100 °C", time: "5–8 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Kamille aus dem Nile-Delta, abgefüllt im GoSipTea Atelier",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/teas/moonlight-chamomile.jpg",
      img2: "assets/img/teas2/moonlight-chamomile.jpg"
    },
    {
      id: "mint-meadow",
      name: "Mint Meadow",
      cat: "kraeutertee",
      price: 4.5,
      size: "80 g · ca. 45 Tassen",
      caffeine: "none",
      intensity: 1,
      tastes: ["kräuterig", "mild"],
      notes: "Pfefferminze, Zitronenverbene, Limette, kühle Frische",
      desc: "Kühle Frische wie ein früher Morgen auf der Wiese. Kräftige Pfefferminze trifft auf zitrische Verbene und einen Hauch Limette. Belebt die Sinne, ganz ohne Koffein und zu jeder Tageszeit.",
      ingredients: ["Pfefferminze", "Zitronenverbene", "Zitronengras", "Limettenschalen", "Ringelblumenblüten"],
      brew: { temp: "100 °C", time: "5–7 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Pfefferminze aus der Ägyptischen Oase Fayoum",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: "Neu",
      img: "assets/img/new/mint-meadow.jpg",
      img2: "assets/img/teas2/mint-meadow.jpg"
    },
    {
      id: "crimson-rooibos",
      name: "Crimson Rooibos",
      cat: "kraeutertee",
      price: 6.5,
      size: "80 g · ca. 40 Tassen",
      caffeine: "none",
      intensity: 2,
      tastes: ["fruchtig", "kräuterig"],
      notes: "Warmer Zedernholz-Ton, Honeybush, Karamell, rubinroter Glanz",
      desc: "Rubinroter Rooibos aus den Cedarbergen: weicher Honigbusch, geröstetes Karamell und ein warmer Zedernholz-Ton. Kräftig genug für den Nachmittag, koffeinfrei genug für den Abend.",
      ingredients: ["Rooibos", "Honeybush", "Kakao-Schalen", "Karamellstücke", "natürliches Aroma"],
      brew: { temp: "100 °C", time: "5–7 Min.", amount: "1 gehäufter TL pro Tasse (250 ml)" },
      origin: "Rooibos aus den Cedarbergen, Südafrika · fairer Direktbezug",
      cert: ["Bio-Anbau", "Fairtrade-Handel"],
      persona: null,
      badge: null,
      img: "assets/img/teas/crimson-rooibos.jpg",
      img2: "assets/img/teas2/crimson-rooibos.jpg"
    },

    /* --- Schwarztee ---------------------------------------------------- */
    {
      id: "golden-harmony",
      name: "Golden Harmony",
      cat: "schwarztee",
      price: 6.9,
      size: "75 g · ca. 38 Tassen",
      caffeine: "medium",
      intensity: 2,
      tastes: ["mild"],
      notes: "Weiches Malz, Klee-Honig, warmer Keks, Hauch Karamell",
      desc: "Ein klassischer Schwarztee mit vollmundigem Aroma und wenig Bitterkeit. Weiches Malz, Klee-Honig und ein warmer Keks-Ton im Abgang. Die verlässliche Alltagsqualität, die jeden Morgen einfach funktioniert.",
      ingredients: ["Schwarztee (Assam- und Ceylon-Blend)"],
      brew: { temp: "100 °C", time: "3–4 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Assam-Tal & Ceylon-Hochland, veredelt im GoSipTea Atelier",
      cert: ["Bio-Anbau", "Fairtrade-Handel"],
      persona: "jonas",
      badge: "Bestseller",
      img: "assets/img/teas/golden-harmony.jpg",
      img2: "assets/img/teas2/golden-harmony.jpg"
    },
    {
      id: "golden-sunrise",
      name: "Golden Sunrise Assam",
      cat: "schwarztee",
      price: 6.5,
      size: "80 g · ca. 40 Tassen",
      caffeine: "high",
      intensity: 3,
      tastes: ["würzig"],
      notes: "Gemälzte Gerste, dunkler Honig, frisches Brot, milde Würze",
      desc: "Kräftiger Second-Flush-Assam für den Start in den Tag mit Malz, dunklem Honig und brotiger Wärme. Verträgt einen Schuss Milch und wird genau dann richtig rund, wenn der Morgen einen Anstoß braucht.",
      ingredients: ["Schwarztee (Assam Second Flush)"],
      brew: { temp: "100 °C", time: "3–4 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Assam-Tal, Nordindien · ausgewählte Gartenpartien",
      cert: ["Bio-Anbau", "Fairtrade-Handel"],
      persona: null,
      badge: "Bestseller",
      img: "assets/img/teas/golden-sunrise.jpg",
      img2: "assets/img/teas2/golden-sunrise.jpg"
    },
    {
      id: "velvet-earl-grey",
      name: "Velvet Earl Grey",
      cat: "schwarztee",
      price: 6.9,
      size: "75 g · ca. 38 Tassen",
      caffeine: "medium",
      intensity: 2,
      tastes: ["fruchtig"],
      notes: "Kaltgepresste Bergamotte, Kornblume, seidige Zitrus, weicher Abgang",
      desc: "Unser Earl Grey, aber samtiger. Ceylon-Schwarztee mit kaltgepresster Bergamotte und blauer Kornblume. Seidige Zitrusfrische ohne Biss, der Nachmittagstee für Schreibtisch und Sonntagskuchen.",
      ingredients: ["Schwarztee (Ceylon)", "Bergamotten-Öl", "Kornblumenblüten", "Orangenschalen"],
      brew: { temp: "100 °C", time: "3–4 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Ceylon-Hochland, Sri Lanka · Bergamotte aus Kalabrien",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: "Bestseller",
      img: "assets/img/teas/velvet-earl-grey.jpg",
      img2: "assets/img/teas2/velvet-earl-grey.jpg"
    },
    {
      id: "spekulatius-stuendchen",
      name: "Spekulatius-Stündchen",
      cat: "specials",
      price: 5.9,
      size: "80 g · ca. 40 Tassen",
      caffeine: "medium",
      intensity: 2,
      tastes: ["würzig", "mild"],
      notes: "Spekulatius, Zimt, geröstete Mandel, Karamell",
      desc: "Der Ofen hat gerade geschlossen, die Plätzchen sind noch warm: Weicher Schwarztee mit Spekulatiusgewürz, Zimt und gerösteter Mandel. Der Adventsklassiker für das Stündchen zwischen Kaffee und Abendtee.",
      ingredients: ["Schwarztee", "Zimtstücke", "Mandeln", "Kakaoschalen", "natürliches Aroma"],
      brew: { temp: "100 °C", time: "3–4 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Ceylon-Basis, komponiert im GoSipTea Atelier",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/xmas/spekulatius-stuendchen.jpg",
      img2: "assets/img/teas2/spekulatius-stuendchen.jpg"
    },

    /* --- Grüntee -------------------------------------------------------- */
    {
      id: "jade-whisper",
      name: "Jade Whisper",
      cat: "gruentee",
      price: 7.5,
      size: "70 g · ca. 35 Tassen",
      caffeine: "low",
      intensity: 2,
      tastes: ["mild", "kräuterig"],
      notes: "Geröstete Kastanie, frisches Gras, Orchidee, süßes Butter-Finale",
      desc: "Ein leiser Jade-Grüntee mit seidigem Körper: geröstete Kastanie, frisch gemähtes Gras und ein blumiger Hauch Orchidee. Das süße Butter-Finale macht ihn zu einem Grüntee für Menschen, die Bitterkeit meiden.",
      ingredients: ["Grüntee (Jade-Cloud-Style)", ],
      brew: { temp: "75–80 °C", time: "2–3 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Teegarten in der Provinz Zhejiang, China",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/teas/jade-whisper.jpg",
      img2: "assets/img/teas2/jade-whisper.jpg"
    },
    {
      id: "morgenlicht-sencha",
      name: "Morgenlicht Sencha",
      cat: "gruentee",
      price: 6.5,
      size: "80 g · ca. 40 Tassen",
      caffeine: "low",
      intensity: 2,
      tastes: ["mild", "kräuterig"],
      notes: "Frisches Gras, junge Blattspitzen, Zitrusnote, klare Klarheit",
      desc: "Gedämpfter Japan-Sencha mit klarem, grünem Auftritt: frisches Gras, eine feine Zitrusnote und ein sauberer Abgang. Der Morgen-Grüntee für alle, die sanft wach werden möchten.",
      ingredients: ["Grüntee (Sencha, gedämpft)"],
      brew: { temp: "75–80 °C", time: "1,5–2,5 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Shizuoka-Präfektur, Japan",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: "Neu",
      img: "assets/img/new/morgenlicht-sencha.jpg",
      img2: "assets/img/teas2/morgenlicht-sencha.jpg"
    },
    {
      id: "gluehglueck-orange-kardamom",
      name: "Glühglück Orange & Kardamom",
      cat: "specials",
      price: 5.9,
      size: "70 g · ca. 35 Tassen",
      caffeine: "low",
      intensity: 2,
      tastes: ["fruchtig", "würzig"],
      notes: "Süße Orange, grüner Kardamom, Nelke, goldener Glanz",
      desc: "Grüntee trifft Glühwein-Begeisterung. Süße Orange, warmer Kardamom und eine Nelke im sanften grünen Körper. Das goldene Glühglück für kalte Balkonabende, ganz ohne Zucker und ohne Koffein-Bombe.",
      ingredients: ["Grüntee (Sencha)", "Orangenschalen", "Kardamom", "Nelken", "Zimt", "natürliches Aroma"],
      brew: { temp: "75–80 °C", time: "2–3 Min.", amount: "1 TL pro Tasse (250 ml)" },
      origin: "Sencha-Basis aus China, komponiert im GoSipTea Atelier",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/xmas/gluehglueck-orange-kardamom.jpg",
      img2: "assets/img/teas2/gluehglueck-orange-kardamom.jpg"
    },

    /* --- Gewürztee & Chai ------------------------------------------------ */
    {
      id: "forest-ember-chai",
      name: "Forest Ember Chai",
      cat: "chai",
      price: 7.9,
      size: "90 g · ca. 45 Tassen",
      caffeine: "high",
      intensity: 3,
      tastes: ["würzig"],
      notes: "Zimt-Glut, Kardamom-Wärme, Kakaonuss, schwarzer Pfeffer",
      desc: "Ein Chai wie ein Abend am Lagerfeuer. Assam-Schwarztee unter einer Glut aus Zimt, Kardamom, Kakaonuss und schwarzem Pfeffer. Klassisch mit Milch und Honig geköchelt oder pur, kräftig und würzig getrunken.",
      ingredients: ["Schwarztee (Assam)", "Zimt", "Kardamom", "Kakaonibs", "Ingwer", "schwarzer Pfeffer", "Nelken"],
      brew: { temp: "100 °C", time: "4–5 Min.", amount: "1 TL pro Tasse; klassisch: 2 Min. mit Milch köcheln" },
      origin: "Assam-Basis, Gewürze aus Kerala, Indien",
      cert: ["Bio-Anbau", "Fairtrade-Handel"],
      persona: null,
      badge: "Bestseller",
      img: "assets/img/teas/forest-ember-chai.jpg",
      img2: "assets/img/teas2/forest-ember-chai.jpg"
    },
    {
      id: "zimtstern-chai",
      name: "Zimtstern-Chai",
      cat: "specials",
      price: 6.9,
      size: "90 g · ca. 45 Tassen",
      caffeine: "high",
      intensity: 3,
      tastes: ["würzig"],
      notes: "Ceylon-Zimt, Kardamom, Sternanis, Kakaonuss",
      desc: "Der chai-artige Klassiker für kalte Tage. Ceylon-Zimt, Kardamom und Sternanis auf kräftigem Schwarztee. Süß-würzig wie der Duft der ersten Plätzchen, ein Chai, der Gemeinschaft atmet.",
      ingredients: ["Schwarztee", "Ceylon-Zimt", "Kardamom", "Sternanis", "Kakaoschalen", "natürliches Aroma"],
      brew: { temp: "100 °C", time: "4–5 Min.", amount: "1 TL pro Tasse; mit Milch & Honig ein Traum" },
      origin: "Ceylon-Basis, Zimt aus Sri Lanka",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: "Bestseller",
      img: "assets/img/xmas/zimtstern-chai.jpg",
      img2: "assets/img/teas2/zimtstern-chai.jpg"
    },

    /* --- Tee-Spezialität ------------------------------------------------ */
    {
      id: "midnight-oolong",
      name: "Midnight Oolong",
      cat: "spezialitaeten",
      price: 9.9,
      size: "60 g Dose · ca. 30 Tassen",
      caffeine: "medium",
      intensity: 3,
      tastes: ["würzig"],
      notes: "Geröstete Kastanie, dunkler Karamell, Orchidee, langes Glutfinale",
      desc: "Ein dunkel gerösteter Oolong für die langen Nächte mit gerösteter Kastanie, dunklem Karamell und einem blumigen Hauch Orchidee. Bis zu vier Aufgüsse, und jede Tasse erzählt eine andere Geschichte.",
      ingredients: ["Oolong-Tee (dunkel geröstet)"],
      brew: { temp: "90 °C", time: "2–3 Min.", amount: "1 TL pro Tasse; bis zu 4 Aufgüsse" },
      origin: "Wuyi-Gebirge, Fujian, China",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/teas/midnight-oolong.jpg",
      img2: "assets/img/teas2/midnight-oolong.jpg"
    },
    {
      id: "emerald-matcha",
      name: "Emerald Matcha Reserve",
      cat: "spezialitaeten",
      price: 12.9,
      size: "30 g Dose · ca. 15 Schalen",
      caffeine: "high",
      intensity: 3,
      tastes: ["kräuterig"],
      notes: "Tiefes Umami, süßes Gras, weiße Schokolade, jadegrüner Samt",
      desc: "Zeremonie-Grade-Matcha aus der ersten Ernte mit tiefem Umami, süßem Gras und einem jadegrünen, samtigen Körper. In einer Steinmühle gemahlen, für die stille Teezeremonie zwischendurch.",
      ingredients: ["Matcha (Zeremonie-Grade, Steinmühle)"],
      brew: { temp: "80 °C", time: "schlagen", amount: "2 Bambuslöffel (ca. 2 g) auf 100 ml" },
      origin: "Uji, Kyoto, Japan · erste Ernte",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/teas/emerald-matcha.jpg",
      img2: "assets/img/teas2/emerald-matcha.jpg"
    },

    /* --- Probierpakete & Geschenksets -------------------------------------- */
    {
      id: "tee-adventskalender-2026",
      name: "Tee-Adventskalender 2026",
      cat: "sets",
      price: 49.9,
      size: "24 Probierpakete + Tee-Set",
      caffeine: "",
      intensity: 2,
      tastes: ["fruchtig", "mild", "würzig", "kräuterig"],
      notes: "24 Probierpakete, exklusives Tee-Set, festliche Überraschungen",
      desc: "Unser Adventskalender mit noch mehr dahinter. Hinter 24 Türchen warten je 2 Tassen Probierpakete aus dem gesamten GoSipTea-Sortiment (Früchte-, Kräuter-, Grün- und Schwarztees). Dazu ein exklusives Tee-Set aus handgemachter Steinzeugkanne, zwei Tassen und Teesieb. So bleibt der gemeinsame Genuss auch nach Weihnachten erhalten.",
      ingredients: ["24 Probierpakete (je ca. 4 g) aus dem Sortiment", "Steinzeugkanne 0,9 l", "2 Steinzeugtassen", "Edelstahl-Teesieb", "24 Türchen-Karten mit Teegeschichten"],
      brew: { temp: "sortenabhängig", time: "sortenabhängig", amount: "je Türchen 1–2 Tassen" },
      origin: "Zusammengestellt im GoSipTea Atelier · Kanne handgemacht",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: "Winter Edition",
      img: "assets/img/xmas/advent.jpg",
      img2: "assets/img/teas2/tee-adventskalender-2026.jpg"
    },
    {
      id: "festtags-probierpaket",
      name: "Festtags-Probierpaket",
      cat: "sets",
      price: 19.9,
      size: "4 × 10 g Festtags-Tees",
      caffeine: "medium",
      intensity: 2,
      tastes: ["würzig", "fruchtig"],
      notes: "Alle vier Festtags-Tees, Duftkerze, Geschenkkarte",
      desc: "Das Festtags-Probierpaket mit allen vier Winter-Kompositionen (je 10 g), einer zum Set passenden Duftkerze und einer handgeschriebenen Geschenkkarte. So schmeckst du die Winterzeit in ihrer ganzen Bandbreite oder machst anderen eine Freude.",
      ingredients: ["Goldener Bratapfel (10 g)", "Glühglück Orange & Kardamom (10 g)", "Spekulatius-Stündchen (10 g)", "Zimtstern-Chai (10 g)", "Duftkerze", "Geschenkkarte"],
      brew: { temp: "sortenabhängig", time: "3–8 Min.", amount: "je Sorte 1 TL pro Tasse" },
      origin: "Zusammengestellt im GoSipTea Atelier",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/xmas/festtags-probierpaket.jpg",
      img2: "assets/img/teas2/festtags-probierpaket.jpg"
    },
    {
      id: "winter-tee-set",
      name: "Winter-Tee-Set",
      cat: "sets",
      price: 29.9,
      size: "Kanne + 2 Tassen + 2 Tees",
      caffeine: "none",
      intensity: 1,
      tastes: ["mild", "kräuterig"],
      notes: "Handgemachtes Steinzeug, Kanne 0,9 l, 2 Bio-Tee-Wahlen",
      desc: "Handgemachtes Steinzeug für gemeinsame Runden mit Kanne (0,9 l), zwei Tassen und zwei frei wählbaren Bio-Tees (je 50 g). Das Set für geteilte Teemomente, von der WG-Küche bis zum Familienadvent.",
      ingredients: ["Steinzeugkanne 0,9 l", "2 Steinzeugtassen", "2 Bio-Tees nach Wahl (je 50 g)"],
      brew: { temp: "sortenabhängig", time: "sortenabhängig", amount: "Kanne füllt ca. 3 Tassen" },
      origin: "Steinzeug aus kleiner Töpferwerkstatt, Tees aus dem Sortiment",
      cert: ["Bio-Anbau", "Plastikfreie Verpackung"],
      persona: null,
      badge: null,
      img: "assets/img/xmas/winter-tee-set.jpg",
      img2: "assets/img/teas2/winter-tee-set.jpg"
    },

    /* --- TeeBombe ---------------------------------------------- */
    {
      id: "teebombe-chai-latte", page: "teebombe-chai-latte.html",
      name: "TeeBombe Chai Latte",
      cat: "teebomben",
      price: 4.9,
      size: "2 Bomben (je ca. 40 g) · 2 große Tassen",
      caffeine: "medium",
      intensity: 2,
      tastes: ["würzig", "mild"],
      notes: "Zimt, Kardamom, weiche Milchwärme, feiner Chai-Abgang",
      desc: "Chai Latte ohne Löffel, ohne Waage, ohne zusätzlichen Zucker. Die Hülle aus gepresstem Bio-Zucker umschließt das komplette Chai-Latte-Pulver und löst sich in der heißen Tasse in zwei bis drei Minuten auf, während würziger Chai mit weicher Milchwärme frei wird. Gewürze verteilen sich gleichmäßig, Klümpchenrühren entfällt, und die Süße kommt ausschließlich aus der Hülle. Handgefertigt in kleiner Auflage und plastikfrei in der Kartonverpackung ist die TeeBombe der schnellste Weg zu einer vollen Tasse Chai.",
      ingredients: ["Hülle aus gepresstem Bio-Zucker", "Chai-Latte-Pulver (Schwarztee-Extrakt, Milchpulver, Zimt, Kardamom, Ingwer)"],
      brew: { temp: "85–90 °C", time: "2–3 Min. auflösen", amount: "1 Bombe pro großer Tasse (ca. 400 ml)" },
      origin: "Handgefertigt in kleiner Auflage · Konzept aus dem GoSipTea Atelier",
      cert: ["Hülle aus Bio-Zucker", "Handgefertigt", "Plastikfreie Kartonverpackung"],
      persona: null,
      badge: "Neu",
      img: "assets/img/teabomben/chai-latte.jpg",
      img2: "assets/img/teabomben/chai-latte-offen.jpg",
      img2: "assets/img/teabomben/chai-latte-offen.jpg"
    },
    {
      id: "teebombe-matcha", page: "teebombe-matcha.html",
      name: "TeeBombe Matcha",
      cat: "teebomben",
      price: 5.2,
      size: "2 Bomben (je ca. 40 g) · 2 große Tassen",
      caffeine: "high",
      intensity: 3,
      tastes: ["kräuterig", "mild"],
      notes: "Umami, frisch grasig, hellgrüner Schaum, sanfte Süße",
      desc: "Die ganze Matcha-Zeremonie in einer Hülle. Statt Sieb und Bambusbesen einfach die TeeBombe in heißes Wasser legen: Die Zuckerhülle löst sich auf, das fein vermahlene Matcha-Pulver verteilt sich gleichmäßig und gibt einen hellgrünen Becher mit umami-frischer Tiefe. Keine zusätzlichen Süßungsmittel, keine Klümpchen – die Süße übernimmt die Hülle aus Bio-Zucker. Handgefertigt und plastikfrei im Karton verpackt, bringt die Bombe den Matcha-Moment überall dorthin, wo eine Tasse Wasser steht.",
      ingredients: ["Hülle aus gepresstem Bio-Zucker", "Matcha-Pulver (Gemüse- und Premium-Matcha)"],
      brew: { temp: "80 °C", time: "2–3 Min. auflösen", amount: "1 Bombe pro großer Tasse (ca. 400 ml)" },
      origin: "Handgefertigt in kleiner Auflage · Konzept aus dem GoSipTea Atelier",
      cert: ["Hülle aus Bio-Zucker", "Handgefertigt", "Plastikfreie Kartonverpackung"],
      persona: null,
      badge: "Neu",
      img: "assets/img/teabomben/matcha.jpg",
      img2: "assets/img/teabomben/matcha-tasse.jpg",
      img2: "assets/img/teabomben/matcha-tasse.jpg"
    },
    {
      id: "teebombe-chai-latte-protein", page: "teebombe-chai-latte-protein.html",
      name: "TeeBombe Chai Latte Protein",
      cat: "teebomben",
      price: 5.5,
      size: "2 Bomben (je ca. 45 g) · 2 große Tassen",
      caffeine: "medium",
      intensity: 2,
      tastes: ["würzig", "mild"],
      notes: "Chai-Würze, cremige Milch, hauch Vanille, Protein-Fülle",
      desc: "Chai Latte und Proteinshake in einem. Die TeeBombe vereint das würzige Chai-Latte-Pulver mit pflanzlichem Erbsenprotein in einer Hülle aus Bio-Zucker; im heißen Wasser aufgelöst entsteht eine cremige, würzige Tasse mit spürbarer Proteinfülle. Kein Shaker, kein Klumpen, keine zusätzliche Süße nötig. Für die Runde nach dem Workout, das späte Frühstück oder jeden Moment, in dem Genuss und Ernährung zusammenkommen sollen.",
      ingredients: ["Hülle aus gepresstem Bio-Zucker", "Chai-Latte-Pulver (Schwarztee-Extrakt, Milchpulver, Zimt, Kardamom)", "pflanzliches Erbsenprotein"],
      brew: { temp: "85–90 °C", time: "2–3 Min. auflösen, zwischendurch umrühren", amount: "1 Bombe pro großer Tasse (ca. 400 ml)" },
      origin: "Handgefertigt in kleiner Auflage · Konzept aus dem GoSipTea Atelier",
      cert: ["Hülle aus Bio-Zucker", "Handgefertigt", "Plastikfreie Kartonverpackung"],
      persona: null,
      badge: "Neu",
      img: "assets/img/teabomben/chai-latte-protein.jpg",
      img2: "assets/img/teabomben/in-tasse.jpg",
      img2: "assets/img/teabomben/chai-latte-offen.jpg"
    },
    {
      id: "teebombe-matcha-protein", page: "teebombe-matcha-protein.html",
      name: "TeeBombe Matcha Protein",
      cat: "teebomben",
      price: 5.8,
      size: "2 Bomben (je ca. 45 g) · 2 große Tassen",
      caffeine: "high",
      intensity: 3,
      tastes: ["kräuterig", "mild"],
      notes: "Umami-Matcha, cremiger Schaum, grüne Frische, Proteinfülle",
      desc: "Matcha trifft Protein, ganz ohne Pulverspektakel. In der Hülle aus gepresstem Bio-Zucker liegen feines Matcha und pflanzliches Erbsenprotein; die Bombe löst sich im heißen Wasser auf und schenkt einen cremig-grünen Becher mit umami-frischem Charakter. Kein Besen, kein Shaker, keine Zusatzsüße – die Süße kommt allein aus der Hülle. Die kompakte Antwort auf die Frage, was nach dem Training, im Büro oder auf Reisen gerade in die Tasse darf.",
      ingredients: ["Hülle aus gepresstem Bio-Zucker", "Matcha-Pulver", "pflanzliches Erbsenprotein"],
      brew: { temp: "80 °C", time: "2–3 Min. auflösen, zwischendurch umrühren", amount: "1 Bombe pro großer Tasse (ca. 400 ml)" },
      origin: "Handgefertigt in kleiner Auflage · Konzept aus dem GoSipTea Atelier",
      cert: ["Hülle aus Bio-Zucker", "Handgefertigt", "Plastikfreie Kartonverpackung"],
      persona: null,
      badge: "Neu",
      img: "assets/img/teabomben/matcha-protein.jpg",
      img2: "assets/img/teabomben/in-tasse.jpg",
      img2: "assets/img/teabomben/matcha-tasse.jpg"
    }
  ]
};

/* ---------------------------------------------------------------------- */
/* Helfer                                                                  */
/* ---------------------------------------------------------------------- */
GOSIP.catById = function (id) {
  return this.categories.find(function (c) { return c.id === id; }) || null;
};

GOSIP.productById = function (id) {
  return this.products.find(function (p) { return p.id === id; }) || null;
};

GOSIP.productsByCat = function (catId) {
  return this.products.filter(function (p) { return p.cat === catId; });
};

GOSIP.caffeineLabel = function (key) {
  return {
    none: "ohne Koffein",
    low: "wenig Koffein",
    medium: "mittleres Koffein",
    high: "viel Koffein"
  }[key] || "";
};

GOSIP.intensityLabel = function (n) {
  return { 1: "sanft", 2: "mittel", 3: "intensiv" }[n] || "";
};

/* EUR-Preis formatieren (immer 2 Nachkommastellen bei Komma-Preisen) */
GOSIP.eur = function (n) {
  return n.toLocaleString("de-DE", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
};

/* Explizit global verfügbar machen (const erzeugt keine window-Eigenschaft) */
window.GOSIP = GOSIP;

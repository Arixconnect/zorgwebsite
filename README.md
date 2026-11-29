# Dagbesteding m’n Werkenzo

Interactieve klantpreview voor Arix Marketing. De zorgwebsite, webshop en het medewerkersbeheer delen één conceptidentiteit en één lokale demowinkel. Het vertrekpunt is een assortiment van vijftien producten, twee voorbeeldberichten en één fictieve bestelling.

## Presenteren

Open de [online presentatie](https://arixconnect.github.io/zorgwebsite/demo/), de [homepage](https://arixconnect.github.io/zorgwebsite/) of het [medewerkersbeheer](https://arixconnect.github.io/zorgwebsite/beheer/). De presentatie bevat ook het conceptlogo en een reset voor de eigen browser. Alle aankopen, betalingen en persoonsgegevens zijn fictief. Telefoon-, mail- en routelinks openen de bijbehorende toepassing op het apparaat.

## Lokaal starten

Gebruik Node.js 24 LTS en pnpm 11. Vanuit deze repository:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start --hostname 127.0.0.1 --port 4173
```

Open [de lokale presentatie](http://127.0.0.1:4173/demo/). Voor ontwikkeling is er `pnpm dev`. De demo werkt met lokaal meegeleverde fonts, beelden en data. Er is geen account of omgevingsvariabele nodig. Zie [.env.example](.env.example).

## Techniek en controle

Next.js App Router, React, TypeScript in strikte modus, een eigen componentenbibliotheek met Manrope, Instrument Serif en Lucide, en lokale browseropslag. De stijlen staan in app/style.css. De seeddata, prijscontrole, demobetaalprovider en bestellogica staan in lib/. De beheeromgeving heeft toegang tot dezelfde demodata als het publieke gedeelte.

```sh
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install chromium
pnpm test
```

De tests starten zo nodig de reeds gebouwde applicatie op poort 4173. Op macOS kunnen ze een geïnstalleerde Google Chrome gebruiken. Via CHROME_PATH is een andere Chromium-installatie te kiezen. Het volledige uitvoeringsverslag staat in [QA.md](QA.md).

Voor GitHub Pages bouw je lokaal met `NEXT_PUBLIC_BASE_PATH=/zorgwebsite pnpm export:preview`. De map out/ bevat de statische site en een terugval voor lokaal aangemaakte artikelen. Publiceer uitsluitend die map op de afzonderlijke previewbranch. Gebruik voor een presentatie op de eigen computer bij voorkeur de gewone serverbuild. Dezelfde-originopslag is lokaal per browser en per websiteadres.

## Wegwijzer

- [Handleiding en videoscript](DEMO_GUIDE.md) en [presentatiebeelden](docs/screenshots/)
- [Huisstijl](BRAND_GUIDELINES.md) en [fotografie en prompts](IMAGE_PROMPTS.md)
- [Architectuur en betalingsverwerking](ARCHITECTURE.md)
- [Hosting en maandlasten](HOSTING.md)
- [Wetgeving, ingangsdata en open punten](COMPLIANCE.md)
- [SEO-migratie](SEO_MIGRATION.md) en [conceptsitemap voor productie](docs/productie/sitemap.xml)
- [Productiebesluit, uitbreidingen, kosten en onbevestigde gegevens](PRODUCTION_CHECKLIST.md)

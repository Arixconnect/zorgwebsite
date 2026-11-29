# Huisstijlconcept voor Dagbesteding m’n Werkenzo

De W van Werkenzo bestaat uit twee brede draden. Elk volgt een eigen bocht, samen vormen ze een leesbare letter. Het korte okerkleurige steekje verwijst naar het textiel in de winkel. Dezelfde W verbindt de winkel en de dagbesteding. Het concept wacht op goedkeuring van de organisatie.

## Logo gebruiken

| Bestand in `public/brand/` | Gebruik |
| --- | --- |
| `primary.svg` | Gestapelde signatuur op een titelblad of in een presentatie. |
| `horizontal.svg` | Hoofdnavigatie en andere brede toepassingen. Het tekengebied is 205 bij 52 eenheden. |
| `mark.svg` | Klein zelfstandig beeldmerk waar de naam dichtbij staat. |
| `favicon.svg` | Vereenvoudigde W op een donker vlak voor browsertabs. |
| `monochrome.svg` | Horizontale versie in één donkere inkt voor drukwerk of een rustige voetregel. |
| `white.svg` | Horizontale witte versie op een effen donkere ondergrond. |

Laat rondom het logo ten minste de hoogte van de kleine letter ‘m’ vrij. Houd de verhoudingen vast. Gebruik de horizontale versie rond 205 CSS-pixels breed, of het losse beeldmerk wanneer de beschikbare breedte de ondertitel onleesbaar maakt. Kies een egale achtergrond en plaats een woordmerk buiten drukke fotografie. Slagschaduwen, omlijningen en uitrekken verstoren de openingen tussen de draden.

Alle letters zijn vectorcontouren. Ook in drukwerk of op een apparaat zonder geïnstalleerde lettertypen blijft de lettervorm behouden. Een logo dat als enige link naar de homepage fungeert, krijgt de toegankelijke naam “Dagbesteding m’n Werkenzo, naar de homepage”. Staat de naam in dezelfde link al als tekst, dan volstaat een lege alternatieve tekst voor het beeldmerk.

## Kleuren

De vlakke navigatiebalk van beide aangeleverde schermafbeeldingen meet in sRGB **#62C1C7**. Beide PNG’s bevatten een beeldschermprofiel. De meting is uitgevoerd na omzetting van dit profiel naar sRGB. Dit is een uit de referentie afgeleide schermkleur. [ONZEKER] Een oorspronkelijk huisstijlbestand of een drukwerkspecificatie kan een andere merkwaarde bevatten.

| Kleur | Waarde | Toepassing |
| --- | --- | --- |
| Turquoise | #62C1C7 | Eerste draad, accenten, achtergrond met donkere tekst |
| Donker petrol | #175553 | Tweede draad, primaire handelingen op lichte ondergrond |
| Turquoise donker | #287A80 | Tekstlinks op wit |
| Turquoise licht | #EAF6F6 | Rustig vlak onder ondersteunende tekst |
| Oker | #CE8B40 | Kleine steek in het beeldmerk |
| Warm wit | #FAF9F6 | Achtergrond voor langere stukken tekst |
| Wit | #FFFFFF | Heldere achtergrond of tekst op donker petrol |
| Houtskool | #243538 | Lopende tekst |
| Donkere logo-inkt | #203D3A | Woordmerk en monochrome drukvariant |

Berekende contrasten volgens de relatieve sRGB-luminantie zijn 8,53:1 voor wit op donker petrol, 5,02:1 voor donker turquoise op wit en 6,08:1 voor houtskool op turquoise. Wit op het lichte merkturquoise haalt 2,11:1. Gebruik daarom donkere tekst op dit vlak. Meet combinaties opnieuw wanneer de ondergrond, lijnkleur of tekstkleur verandert.

## Typografie

Gebruik Manrope voor navigatie, labels, formulieren en lopende tekst. Gebruik Instrument Serif voor een korte redactionele kop. Een cursief woord kan nadruk leggen op een menselijke kwaliteit. Houd bedragen, productvarianten, instructies en de namen van knoppen in Manrope. Laat tekst tot 200% vergroten en lange woorden binnen een smal scherm afbreken.

De drie WOFF2-bestanden in `public/fonts/` bevatten de Latijnse tekens die in de Nederlandse presentatie worden gebruikt. Manrope is variabel van 200 tot 800. Instrument Serif heeft twee afzonderlijke bestanden voor normaal en cursief. Host deze bestanden samen met beide meegeleverde OFL 1.1-licenties. De browser heeft geen verbinding met een fontleverancier nodig. [Manrope](https://fonts.google.com/specimen/Manrope) · [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)

## Fotografie en taal

Gebruik zacht zijlicht op handen, stof, hout en materialen. Laat bij producten het patroon en bij werktafels de handeling zien. Vermeld bij demonstratiebeelden dat het gaat om AI-sfeerbeelden of AI-productbeelden. Vraag voor productie goedkeuring voor representatieve foto's, productinformatie en eventuele herkenbare personen. Zie ook [de beeldbeschrijvingen](IMAGE_PROMPTS.md).

Spreek de bezoeker aan met ‘je’. Schrijf bijvoorbeeld “Wat doe je graag? We kijken samen wat bij je past.” Geef één concrete handeling per knop, zoals “Maak kennis met ons” of “Voeg toe aan winkelwagen”. Gebruik alleen bevestigde informatie over activiteiten, beschikbaarheid en herkomst van producten.

## Onderdelen en toegankelijkheid

Geef de primaire handeling een donker vlak met een goed leesbaar label. Gebruik een rustige tweede knop of onderstreepte tekstlink voor een tweede route. Houd rond klikbare elementen voldoende ruimte en streef naar minstens 44 bij 44 CSS-pixels voor aanraakbediening. Kies een zichtbare focusrand die ook op een donkere knop opvalt.

Plaats een zichtbaar label boven een invoerveld. Zet foutmeldingen bij het veld en vertel hoe de bezoeker de invoer kan herstellen. Geef voorraad, publicatiestatus en betaaluitkomst een tekstlabel. Gebruik het kleurenpalet als ondersteuning van deze tekst. Leg de leesvolgorde eerst vast en pas daarna een tweekolomsindeling of beeldgalerij toe. WCAG 2.2 AA is het ontwerpdoel. De testresultaten bij de oplevering beschrijven de daadwerkelijk onderzochte onderdelen.

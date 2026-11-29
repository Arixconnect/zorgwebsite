# Besluitlijst voor productie

De preview ondersteunt een klantbesluit. Pas na akkoord op scope, offerte, eigenaarschap en acceptatie volgt een productieomgeving. Deze lijst is ook de intake voor die offerte. Het genoemde budget van € 500–1.700 is indicatief. Tel de posten hieronder op vóór het vastleggen van een productiedatum.

## Noodzakelijke werkzaamheden

Onderstaande raming is een **eigen calculatie op € 65 per uur exclusief btw** voor voortbouwen op het maatwerkprototype. De ondergrens veronderstelt dat de klant geordende, complete product- en bedrijfsinformatie aanlevert. Complexiteit betreft techniek en afstemming. Externe beoordeling, laboratoriumtests, fotografie, groei en abonnementen zijn afzonderlijke posten.

| Oplevering en eigenaar | Vereist acceptatiebewijs | Complexiteit | Indicatie |
| --- | --- | --- | --- |
| Klant en Arix valideren aanbod, contact, inhoud, rechten en winkelbeleid | Gedateerde akkoordlijst per pagina en SKU. Definitieve, bewaarbare voorwaarden en verkoopinformatie goedgekeurd. | Laag–middel | 3–6 uur, € 195–390 |
| Arix richt database, rollen, MFA, veilige uploads en catalogus in | Medewerker kan alleen bevoegd werk uitvoeren. Concepten en incomplete/onveilige producten zijn server-side geblokkeerd voor verkoop. | Hoog | 10–18 uur, € 650–1.170 |
| Arix bouwt productiecheckout, Mollie, voorraad en terugbetaling | Testmodus doorloopt betaald, mislukt, geannuleerd, verlopen, hangend, dubbele en vertraagde callbacks, uitverkochte variant en gecontroleerde gedeeltelijke refund. | Hoog | 10–18 uur, € 650–1.170 |
| Arix en klant richten zakelijke processen, bevestigingen en retour in | Testorder en herroeping als gast. Tijdstempel en bevestigingsmail komen aan. Leverings-, afhaal-, garantie-, retour- en restitutietaak hebben een eigenaar. | Middel | 5–9 uur, € 325–585 |
| Arix richt infra, privacy, back-up, monitoring en herstel in | DPA's, logbeleid, afgeschermde staging, werkend TLS en gedocumenteerde herstelproef inclusief media en betaalreconciliatie. | Middel–hoog | 5–9 uur, € 325–585 |
| Arix voert migratie, toegankelijkheidscontrole en acceptatie uit | Geteste URL-tabel, metadata/productfeed, toetsenbord en schermlezer, gebruikersacceptatie op mobiel, betaalroute en ondertekend vrijgavebesluit. | Middel | 5–9 uur, € 325–585 |

**Indicatie maatwerkproductie 38–69 uur, € 2.470–4.485 eenmalig exclusief btw**, plus hosting, onderhoud en externe kosten. De bovengrens van € 1.700 laat bij dit rekentarief ongeveer 26 uur toe. Kies bij een harde budgetgrens voor een apart geoffreerde beperkte eerste livefase, bijvoorbeeld alleen zorginformatie en contact, of vergelijk een beheerde standaardwinkel inclusief het werk voor veiligheid, content en herroeping. Leg de resterende webwinkelfuncties opnieuw ter beslissing voor. Het is onverantwoord de volledige maatwerkproductie binnen dit budget te beloven voordat de leverancier- en productdossiers bekend zijn.

## Volgorde en bewijsstukken

- [ ] **Klant** bevestigt identiteit, adres, telefoon, e-mail, KvK en btw-gegevens, logo en eigendom van domein/beeldmateriaal. Test het mailboxadres en voer een contactproef uit met instemming.
- [ ] **Klant** levert definitieve prijzen incl. btw, voorraad per variant, echte representatieve foto's, verzendgebied, vervoerder, kosten, afhaallogistiek, levertermijnen en retouradres. Archiveer alle demoproducten op productie.
- [ ] **Klant met productdeskundige** classificeert baby-, textiel- en speelgoedartikelen en tekent vereiste veiligheidsdossiers per SKU af. Bevestig de verantwoordelijke EU-partij en vereiste waarschuwingen. Begroot externe beoordeling en eventuele laboratoriumtesten per artikel op offerte. Alleen vrijgegeven producten mogen de server-side publicatie- en checkoutcontrole passeren.
- [ ] **Klant met adviseur** bepaalt zorgkader, privacy- en klachtencontact, toepasselijkheid Wkkgz/Wtza/Jeugdwet, EAA en mogelijke micro-uitzondering. Leg per gegevensstroom een rechtsgrond, ontvanger, bewaartermijn en verwijdering vast. Juridische toetsing van voorwaarden en garanties is een externe offerte.
- [ ] **Arix** laat opdrachtgever eigenaar worden van hosting, domein en Mollie-profiel. Richt beperkte toegang, MFA, testomgeving, secrets, sessieverval, logging en waarschuwingen in. Rond verwerkersafspraken af. Verifieer de bevoegde opdrachtgever voor iedere latere DNS-wijziging.
- [ ] **Arix** controleert in de volledige betaal- en beheerketen autorisatie, servervalidatie, CSRF-bescherming, veilige uploads, rate limits, prijs en beschikbare voorraad. Test gelijktijdige laatste aankopen, herhaalde checkout, webhooks buiten volgorde en retry na netwerkstoring. Doe een restore op een aparte omgeving.
- [ ] **Klant en Arix** testen gastkoop met echte wettelijke informatie, reële betaalkeuze bij verzending, prijzen voor de laatste klik, ontvangstmails, toegankelijke herroepingsfunctie plus modelformulier, standaard EU-garantiebericht, eventuele toepasselijke labels, retour en terugboeking.
- [ ] **Arix** maakt van de klantdata een nieuwe productiebron. Verwijder demo-reset en publieke demo-admin uit de productiebuild/omgeving. Scherm beheer met serverautorisatie af. Zet productie-indexering alleen aan op goedgekeurde inhoud. Voer [het SEO-migratieplan](SEO_MIGRATION.md) uit na akkoord.
- [ ] **Klant en Arix** leggen vrijgave, onderhoudscontract, terugvalplan, bereikbaarheidsafspraken en verantwoordelijke voor wekelijkse ordercontrole vast.

## Optionele uitbreidingen

| Uitbreiding | Wanneer de meerwaarde ontstaat | Complexiteit | Extra eenmalig bij € 65/uur | Extra periodiek |
| --- | --- | --- | --- | --- |
| Verzendlabels en track & trace | Veel tijd gaat naar het overtypen van gegevens | Middel | 3–6 uur, € 195–390 | Vervoerderscontract en labelkosten op offerte |
| Koppeling met boekhouding | Wekelijks terugkerende handmatige reconciliatie | Middel–hoog | 5–10 uur, € 325–650 | Eventuele connectorlicentie op offerte |
| Filters op extra materiaal of gelegenheid | Groei van assortiment of zoekvragen | Laag–middel | 2–4 uur, € 130–260 | Inhoud bijhouden door medewerker |
| Verbeterde zoek- of voorraadrapportage | Meer artikelen en een concrete informatievraag | Middel | 3–6 uur, € 195–390 | Eventuele zoekdienst na verbruiksmeting |
| Extra taalversie | Aantoonbare behoefte van bezoekers en vertalingen beschikbaar | Middel | 5–10 uur, € 325–650 | Vertaling en redactie naar omvang |
| Privacyvriendelijke geaggregeerde statistiek | Na privacybeoordeling en concrete meetvraag | Middel | 2–5 uur, € 130–325 | Licentie en beheer afhankelijk van keuze |

Klantaccounts, een cliëntendossier, advertentietracking en zorgadministratie maken geen deel uit van het productiebesluit voor deze winkel. Maandelijkse infrastructuur, technisch beheer en de kosten per betaling staan in [HOSTING.md](HOSTING.md).

## Onbevestigde klantgegevens

- **[ONZEKER]** De handelsnaam, Burchtgracht 1, 6851 BJ Huissen, 026-7851837, team@dagbestedingmijnwerkenzo.com en KvK 76195023 zijn overgenomen uit de aangeleverde informatie. Controleer de handelsnaam en het nummer aan de hand van een actueel uittreksel. Bevestig de afwijkende domeinextensies van website (.nl) en e-mail (.com) met de organisatie.
- **[ONZEKER]** Actuele openingstijden, personeelsgegevens, capaciteit, toegankelijkheid van het pand, exacte activiteiten, doelgroepdetails, contracten, indicaties, vergoedingen, klachtenfunctionaris, certificering en sociale accounts.
- **[ONZEKER]** Leverancier en maker per product, veiligheidsklasse, product-ID en batch, materialen en maatvoering, herkomst, CE waar van toepassing, garantie, gebruiksadvies en beeldrechten.
- **[ONZEKER]** Werkelijke verkoopvoorraad en actuele prijs. Alleen € 19,95 voor de afgebeelde vlaggenlijnen is zichtbaar in het aangeleverde oude winkelbeeld. Alle overige voorbeeldprijzen en variantvoorraden zijn fictief.
- **[ONZEKER]** Verzenden, afhalen, retourkosten, betaalopties en commerciële afspraken. Het betaalmerk op de oude screenshot bevestigt geen huidig Mollie-contract.
- **[ONZEKER]** Provider, hostingcontract en bestaande URL’s, analysetoegang, leveranciers en productiebudget. Het nieuwe logo, fotografische stijl en categorie-indeling vragen klantgoedkeuring.

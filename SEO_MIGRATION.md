# Vindbaarheid en migratie in Huissen

## Bron en zoekintentie

De aangeleverde pagina bevestigt één vestiging in Huissen met vier vormen van daginvulling, plus een winkel met onder andere vlaggenlijnen. De oude website gaf bij controle op 28 november 2026 een omleidingslus. De URL’s achter menuteksten, categorieën en artikelen zijn daardoor onbekend. Het bronmateriaal bewijst geen lokale rangorde, zoekvolume, verzorgingsgebied of contractfinanciering. De gemeente Lingewaard gebruikt ‘dagbesteding’ ook voor activiteiten die invulling geven aan de dag. De lokale regeling ondersteunt de gekozen woordenschat en bewijst geen relatie tussen deze organisatie en de gemeente. [Verordening sociaal domein Lingewaard 2026, onderdeel 5.3.2](https://zoek.officielebekendmakingen.nl/gmb-2025-565035.pdf)

| Zoekvraag en intentie | Best passende pagina | Benodigde feiten |
| --- | --- | --- |
| Dagbesteding Huissen, kennismaken met dagbesteding | / en /kennismaken | Organisatie, locatie en bereikbare contactroute |
| Dagbesteding Lingewaard, dagbesteding omgeving Arnhem of Nijmegen | /contact en /dagbesteding | Benoem de eigen locatie in Huissen. Valideer bereikbaarheid en verzorgingsgebied vóór regioclaims. Maak geen herhaalde stadspagina’s. |
| Dagbesteding voor mensen met een verstandelijke of lichamelijke beperking, werk op maat | /dagbesteding en /activiteiten | Korte omschrijving van de vier bevestigde onderdelen en link naar kennismaken |
| Vlaggenlijnen, stoffen vlaggenlijn, textielcadeaus, decoratie en accessoires | /webshop, categorieën en afzonderlijke productpagina’s | Goedgekeurde fotoserie, type, variant, prijs en beschikbaarheid |

Schrijf korte concrete antwoorden op vragen zoals ‘Waar zit m’n Werkenzo?’ en ‘Hoe kan ik kennismaken?’. Vermeld adres en contactgegevens consistent in de contactpagina, footer en Organization-data. Feitelijke, crawlbare antwoorden maken de website ook duidelijk voor antwoordmachines. Er zijn geen voorspellingen gedaan over zichtbaarheid in AI-antwoorden.

## Preview en productievrijgave

De preview blijft buiten zoekresultaten. Geef de demopagina's een noindex-instructie, houd ze buiten productiesitemaps en link er niet naar vanaf de klantwebsite. Een robots.txt-blokkade alleen garandeert geen verwijdering uit een index. Als crawlen is geblokkeerd kan een zoekmachine de noindex-instructie niet lezen. Een afgeschermde preview of een lokale presentatie geeft verdere controle. [Google over noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

Genereer in de definitieve serveromgeving per goedgekeurde pagina een eigen titel, beschrijving, vervolglinks, taal en self-canonical op de gekozen HTTPS-host. Gebruik Open Graph-metadata met definitieve absolute foto-URL’s. Houd zoekopdrachten, winkelwagen, checkout, bevestigingen, medewerkersbeheer, concepten en demonstraties uit de XML-sitemap. Exporteer alleen indexeerbare canonical URL’s met status 200. Voeg lastmod uitsluitend bij wezenlijke inhoudswijziging toe. Kies voor filtervarianten een consistente canonieke route. Laat ontbrekende producten en nieuwsberichten HTTP 404 of 410 retourneren. [Google-sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

Controleer Product/Offer op zichtbare, actuele prijs, EUR, voorraad, URL en variant, en BreadcrumbList op de feitelijke pagina-hiërarchie. Gebruik Organization voor de juridische identiteit. Voeg LocalBusiness alleen toe na verificatie van vestigings- en bezoekinformatie. Publiceer geen demovoorraad, fictieve beoordelingen of gegenereerde zorgresultaten in zoekfeeds. Test afgeleverde HTML, structured data en mobiele rendering met Search Console en de Rich Results Test. [Google-productgegevens](https://developers.google.com/search/docs/appearance/structured-data/product) · [Organisatiegegevens](https://developers.google.com/search/docs/appearance/structured-data/organization)

## Draaiboek voor de toekomstige migratie

1. Vraag toegang tot de oude sitemap, CMS-export, serverlogs en Search Console. Exporteer oude pagina’s met status, verkeer en links. Noteer echte oude paden, queryparameters, product-ID’s, varianten, afbeelding-URL’s, domeinalias en www/https-gedrag. Bewaar een gedateerde nulmeting en een herstelbare kopie van oude site/instellingen.
2. Laat de eigenaar de bestemming per oude URL beoordelen. Gebruik onderstaande tabel als werkblad en vul aangetroffen bron-URL’s letterlijk in. Routewijzigingen zijn nu niet geactiveerd.

   | Oude bron | Nieuwe bestemming | Besluit |
   | --- | --- | --- |
   | Homepage op / | / | Behoud pad. Onderzoek de omleidingslus en valideer gewenste host. |
   | [ONZEKER] oude winkelindex | /webshop | Permanente redirect na inhoudscontrole. |
   | [ONZEKER] oude vlaggenlijncategorie | /webshop/categorie/vlaggenlijnen | Categorie-identiteit verifiëren. |
   | [ONZEKER] oud product met artikelnummer | /webshop/product/{goedgekeurde-slug} | Koppel op artikelidentiteit. Bij definitief ontbreken en geen equivalent 404/410. |
   | [ONZEKER] voorwaarden-, privacy- en retourpagina’s | /algemene-voorwaarden, /privacy, /verzenden-en-retourneren | Kies per document zijn eigen passende bestemming. |

3. Genereer een redirecttabel voor 301 of 308 in één stap naar de uiteindelijke canonical. Vermijd ketens, lussen en bulkverwijzingen van verwijderde artikelen naar de homepage. Zorg dat relevante oude extern gelinkte afbeeldingen hun opvolger bereiken. Behoud bestaande relevante paden als dat eenvoudiger is.
4. Test op afgeschermde staging oude URL → eind-URL → inhoud/status, interne links, structured data, social previews, sitemap, snelheid en mobiel. Laat de klant de referentielijst, productgegevens, terugvaloptie en het omschakelmoment aftekenen. Bewaar de demo-indexeringsblokkade op alle demo-omgevingen.
5. Pas ná akkoord eventuele hostinstellingen aan, dien de sitemap in en inspecteer een steekproef van pagina’s. Monitor redirects, echte 404’s, indexering, organische zoekvragen en conversiepunten na 1, 7 en 30 dagen. Houd permanente redirects ten minste een jaar beschikbaar en bij bestaande waardevolle links zo lang mogelijk. Bij uitval rol het releasepakket terug en herstel de geteste oude configuratie. [Google-draaiboek voor siteverhuizingen](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

In de previewfase zijn geen Search Console-, productie- of DNS-wijzigingen nodig.

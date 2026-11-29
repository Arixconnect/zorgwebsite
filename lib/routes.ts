import { seed } from "./seed";
import { slugify } from "./model";
export const labels: Record<string, string> = {
  "/": "Home",
  "/over-ons": "Over ons",
  "/dagbesteding": "Dagbesteding",
  "/activiteiten": "Activiteiten",
  "/webshop": "Webshop",
  "/winkelwagen": "Winkelwagen",
  "/afrekenen": "Afrekenen",
  "/bestelbevestiging": "Bestelbevestiging",
  "/nieuws": "Nieuws",
  "/veelgestelde-vragen": "Veelgestelde vragen",
  "/kennismaken": "Kennismaken",
  "/contact": "Contact",
  "/privacy": "Privacy",
  "/cookies": "Cookies en opslag",
  "/algemene-voorwaarden": "Algemene voorwaarden",
  "/verzenden-en-retourneren": "Verzenden en retourneren",
  "/herroepen": "Overeenkomst herroepen",
  "/toegankelijkheid": "Toegankelijkheid",
  "/klachtenregeling": "Klachtenregeling",
  "/beheer": "Overzicht",
  "/beheer/producten": "Producten",
  "/beheer/producten/nieuw": "Product toevoegen",
  "/beheer/bestellingen": "Bestellingen",
  "/beheer/nieuws": "Nieuwsbeheer",
  "/beheer/nieuws/nieuw": "Nieuwsbericht toevoegen",
  "/demo": "Presentatie",
  "/demo/brand": "Logo en huisstijl",
};
export const knownPaths = [
  ...Object.keys(labels),
  ...seed.products.flatMap((p) => [
    "/webshop/product/" + p.slug,
    "/beheer/producten/" + p.id,
  ]),
  ...seed.categories.map((c) => "/webshop/categorie/" + slugify(c)),
  ...seed.news.flatMap((n) => ["/nieuws/" + n.slug, "/beheer/nieuws/" + n.id]),
  "/beheer/bestellingen/MW-1001",
];
export const titleFor = (path: string) =>
  labels[path] ||
  seed.products.find((p) => path.endsWith("/" + p.slug))?.name ||
  seed.news.find((n) => path.endsWith("/" + n.slug))?.title ||
  seed.categories.find((c) => path.endsWith("/" + slugify(c))) ||
  decodeURIComponent(path.split("/").pop() || "Pagina").replaceAll("-", " ");

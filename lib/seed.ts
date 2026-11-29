import { categories, slugify, type Data, type Product } from "./model";
const date = "2026-11-20T12:00:00Z";
export const patterns = [
  "Roze met stippen",
  "Rood met bloemen",
  "Roze met bloemen",
  "Blauw met geel",
  "Turquoise met bloemen",
  "Rood met blauw",
];
export function blankProduct(): Product {
  return {
    id: "",
    sku: "",
    name: "",
    slug: "",
    category: categories[0],
    price: 0,
    stock: 0,
    short: "",
    description: "",
    images: [],
    variants: [],
    status: "Concept",
    seoTitle: "",
    meta: "",
    safety: "Beoordeling voor verkoop staat open.",
    manufacturer: "",
    operator: "",
    material: "",
    size: "",
    instructions: "",
    warnings: "",
    documents: "",
    ce: "Te beoordelen",
    reviewed: false,
    created: date,
    updated: date,
  };
}
const names = [
  "Gevlochten koordarmband",
  "Slabsjaaltje",
  "Kadoset voor een baby",
  "Giraffe knuffeltje",
  "Stoffen etui",
  "Bijtring",
  "Zacht knuffeldoekje",
  "Baby omslagdoek",
  "Houten decoratie",
];
const prices = [895, 995, 2495, 1595, 1095, 795, 1295, 2495, 1495];
const products: Product[] = [
  ...patterns.map((p) => "Vlaggenlijn · " + p),
  ...names,
].map((name, i) => {
  const cat = i < 6 ? 0 : i - 5,
    price = i < 6 ? 1995 : prices[i - 6],
    description =
      i < 6
        ? "Een rij kleurrijke stoffen vlaggetjes. Bekijk het patroon van dichtbij en kies jouw favoriete kleuren."
        : "Bekijk de vorm en details van dit voorbeeld uit de collectie " +
          categories[cat].toLowerCase() +
          ".";
  return {
    ...blankProduct(),
    id: "p" + (i + 1),
    sku: "MW-" + String(101 + i),
    name,
    slug: slugify(name),
    category: categories[cat],
    price,
    stock: i === 14 ? 0 : (i % 5) + 2,
    short: description,
    description,
    images: [
      "/images/" + (i < 6 ? "vlag-" + (i + 1) : "artikel-" + (i - 5)) + ".webp",
    ],
    variants: [i < 6 ? patterns[i] : "Standaard"],
    status: "Gepubliceerd",
    seoTitle: name + " | Webshop m’n Werkenzo",
    meta: name + ". " + description,
  };
});
export const seed: Data = {
  products,
  categories: [...categories],
  news: [
    {
      id: "n1",
      slug: "kleur-aan-de-werktafel",
      title: "Kleur aan de werktafel",
      intro:
        "Wat gebeurt er als je stippen, bloemen en strepen naast elkaar legt?",
      body: "Leg twee stoffen naast elkaar. Welke kleuren vallen op? In dit voorbeeld verkennen we hoe je met kleine stukken stof een eigen combinatie maakt. Je kiest zelf wat je mooi vindt.",
      image: "/images/hero.webp",
      published: true,
      date,
    },
    {
      id: "n2",
      slug: "een-kijkje-in-de-webshop",
      title: "Een kijkje in de webshop",
      intro: "Ontdek de zes patronen van de vlaggenlijnen.",
      body: "Van roze met stippen tot blauw met geel. Op de productpagina kun je elk patroon bekijken en een bestelling uitproberen.",
      image: "/images/vlag-4.webp",
      published: true,
      date: "2026-11-12T12:00:00Z",
    },
  ],
  cart: [],
  orders: [
    {
      id: "MW-1001",
      date,
      lines: [
        {
          product: "p1",
          variant: patterns[0],
          qty: 1,
          name: products[0].name,
          price: 1995,
        },
      ],
      shipping: "Afhalen",
      fee: 0,
      total: 1995,
      payment: "Geslaagd",
      status: "Nieuw",
    },
  ],
  lastOrder: "",
};

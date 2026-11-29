export const groups = [
  "Feest & decoratie",
  "Baby & kind",
  "Sieraden & accessoires",
  "Knuffels & speelgoed",
] as const;
export const categories = [
  "Vlaggenlijnen",
  "Armbanden",
  "Slabsjaaltjes",
  "Kadoset baby",
  "Giraffe knuffeltjes",
  "Allerlei",
  "Bijtringen",
  "Knuffeldoekjes",
  "Baby omslagdoeken",
  "Decoratie hout",
];
export const categoryGroups = [0, 2, 1, 1, 3, 0, 1, 3, 1, 0];
export const statuses = [
  "Nieuw",
  "In behandeling",
  "Gereed voor afhalen",
  "Verzonden",
  "Afgerond",
  "Geannuleerd",
  "Retour aangevraagd",
] as const;
export type Publication = "Concept" | "Gepubliceerd" | "Gearchiveerd";
export type Payment = "Geslaagd" | "Mislukt" | "Geannuleerd" | "In behandeling";
export type Shipping = "Afhalen" | "Verzenden";
export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  short: string;
  description: string;
  images: string[];
  variants: string[];
  status: Publication;
  seoTitle: string;
  meta: string;
  safety: string;
  manufacturer: string;
  operator: string;
  material: string;
  size: string;
  instructions: string;
  warnings: string;
  documents: string;
  ce: string;
  reviewed: boolean;
  created: string;
  updated: string;
}
export interface News {
  id: string;
  slug: string;
  title: string;
  intro: string;
  body: string;
  image: string;
  published: boolean;
  date: string;
}
export interface CartLine {
  product: string;
  variant: string;
  qty: number;
}
export interface OrderLine extends CartLine {
  name: string;
  price: number;
}
export interface Order {
  id: string;
  date: string;
  lines: OrderLine[];
  shipping: Shipping;
  fee: number;
  total: number;
  payment: Payment;
  status: (typeof statuses)[number];
  paymentReference?: string;
  withdrawal?: string;
}
export interface Data {
  products: Product[];
  news: News[];
  orders: Order[];
  cart: CartLine[];
  lastOrder: string;
  categories: string[];
  categoryAssignments?: Record<string, string>;
}
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (src: string) => (src.startsWith("/") ? base + src : src);
export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const money = (n: number) =>
  new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(
    n / 100,
  );
export const dateNL = (s: string) =>
  new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  }).format(new Date(s));
export const tel = "026-7851837",
  mail = "team@dagbestedingmijnwerkenzo.com";
export const publicPath = (p: Product) => "/webshop/product/" + p.slug;
export const visible = (p: Product) => p.status === "Gepubliceerd";
export const shippingCost = (s: Shipping) => (s === "Verzenden" ? 495 : 0);

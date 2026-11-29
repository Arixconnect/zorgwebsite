import type { Metadata } from "next";
import { Site } from "../../components/Site";
import { knownPaths, titleFor } from "../../lib/routes";
import { seed } from "../../lib/seed";
import { publicPath } from "../../lib/model";
type Props = { params: Promise<{ parts?: string[] }> };
export function generateStaticParams() {
  return knownPaths.map((path) => ({ parts: path.split("/").filter(Boolean) }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = "/" + ((await params).parts || []).join("/"),
    product = seed.products.find((p) => publicPath(p) === path),
    news = seed.news.find((n) => "/nieuws/" + n.slug === path);
  const title =
    product?.seoTitle ||
    (path === "/" ? "Dagbesteding in Huissen" : titleFor(path)) +
      " | m’n Werkenzo";
  const description =
    product?.meta ||
    news?.intro ||
    (path === "/"
      ? "Werk op maat, ontspanning en persoonlijke aandacht in het centrum van Huissen. Maak kennis met m’n Werkenzo en ontdek de webshop."
      : titleFor(path) +
        " bij Dagbesteding m’n Werkenzo in Huissen. Bekijk deze interactieve preview.");
  const url =
    "https://www.dagbestedingmijnwerkenzo.nl" +
    path +
    (path === "/" ? "" : "/");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "nl_NL" },
  };
}
export default async function Page({ params }: Props) {
  return <Site path={"/" + ((await params).parts || []).join("/")} />;
}

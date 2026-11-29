"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Home, InfoPage } from "./Public";
import { Admin } from "./Admin";
import {
  Cart,
  Catalog,
  Checkout,
  Confirmation,
  ProductPage,
  Withdrawal,
} from "./Shop";
import { Footer, Header, Panel } from "./ui";
import { Presentation } from "./Presentation";
import { useData } from "../lib/store";
import { publicPath, visible } from "../lib/model";
import { browserPath } from "../lib/navigation";
import { titleFor } from "../lib/routes";
const noSubscription = () => () => {};
export function Site({ path: serverPath }: { path: string }) {
  const path = useSyncExternalStore(
    noSubscription,
    browserPath,
    () => serverPath,
  );
  const d = useData(),
    [cart, setCart] = useState(false);
  const p = d.products.find((p) => publicPath(p) === path && visible(p)),
    url = "https://www.dagbestedingmijnwerkenzo.nl";
  const news = d.news.find((n) => n.published && "/nieuws/" + n.slug === path);
  const pageTitle = p
    ? p.seoTitle || p.name + " | m’n Werkenzo"
    : news
      ? news.title + " | m’n Werkenzo"
      : "";
  const summary = p ? p.meta || p.short : news?.intro;
  useEffect(() => {
    if (!pageTitle) return;
    document.querySelector("title")?.replaceChildren(pageTitle);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", pageTitle);
    if (summary)
      for (const selector of [
        'meta[name="description"]',
        'meta[property="og:description"]',
      ])
        document.querySelector(selector)?.setAttribute("content", summary);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", url + path + "/");
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", url + path + "/");
  }, [pageTitle, summary, path, url]);
  const org = {
    "@type": "Organization",
    name: "Dagbesteding m’n Werkenzo",
    url,
    telephone: "+31267851837",
    email: "team@dagbestedingmijnwerkenzo.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Burchtgracht 1",
      postalCode: "6851 BJ",
      addressLocality: "Huissen",
      addressCountry: "NL",
    },
  };
  const parts = path.split("/").filter(Boolean);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      org,
      ...(p
        ? [
            {
              "@type": "Product",
              name: p.name,
              sku: p.sku,
              description: p.short,
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: url },
          ...parts.map((_, i) => {
            const part = "/" + parts.slice(0, i + 1).join("/");
            return {
              "@type": "ListItem",
              position: i + 2,
              name: titleFor(part),
              item: url + part,
            };
          }),
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Header
        count={d.cart.reduce((s, l) => s + l.qty, 0)}
        openCart={() => setCart(true)}
        path={path}
      />
      <main id="inhoud" tabIndex={-1}>
        {path === "/" ? (
          <Home />
        ) : path === "/webshop" || path.startsWith("/webshop/categorie/") ? (
          <Catalog key={path} category={path.split("/")[3]} />
        ) : path.startsWith("/webshop/product/") ? (
          <ProductPage
            key={path}
            slug={path.split("/")[3]}
            openCart={() => setCart(true)}
          />
        ) : path === "/winkelwagen" ? (
          <Cart />
        ) : path === "/afrekenen" ? (
          <Checkout />
        ) : path === "/bestelbevestiging" ? (
          <Confirmation />
        ) : path === "/herroepen" ? (
          <Withdrawal />
        ) : path === "/beheer" || path.startsWith("/beheer/") ? (
          <Admin key={path} path={path} />
        ) : path === "/demo" || path === "/demo/brand" ? (
          <Presentation brand={path.endsWith("/brand")} />
        ) : (
          <InfoPage path={path} />
        )}
      </main>
      <Footer />
      {cart && (
        <Panel name="Je winkelwagen" close={() => setCart(false)}>
          <Cart compact />
        </Panel>
      )}
    </>
  );
}

import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { knownPaths } from "../lib/routes";
import { test, expect, addFlag, flagPath } from "./browser";

const screens: [string, string][] = [
  ["homepage-desktop", "/"],
  ["webshop", "/webshop/"],
  ["productdetail", flagPath],
  ["winkelwagen", "/winkelwagen/"],
  ["checkout", "/afrekenen/"],
  ["dashboard", "/beheer/"],
  ["productbeheer", "/beheer/producten/"],
  ["bestellingenbeheer", "/beheer/bestellingen/"],
  ["nieuwsbeheer", "/beheer/nieuws/"],
];

test("presentatiebeelden met een gevulde winkelwagen en uitsluitend fictieve gegevens", async ({
  page,
}, info) => {
  const output = info.outputPath("screenshots");
  await mkdir(output, { recursive: true });
  await addFlag(page);
  for (const [file, path] of screens) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map(async (image) => {
          image.loading = "eager";
          await image.decode();
        }),
      );
    });
    await page.screenshot({
      path: join(output, file + ".jpg"),
      quality: 85,
      fullPage: file === "checkout",
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".herophoto img").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: join(output, "homepage-mobiel.jpg"),
    quality: 85,
  });
});

for (const width of [375, 390, 768, 1024, 1440]) {
  test(
    "geen horizontale pagina-overloop bij " + width + " px",
    async ({ page }) => {
      await page.setViewportSize({ width, height: width < 400 ? 812 : 900 });
      await addFlag(page);
      for (const path of [
        "/",
        "/webshop/",
        flagPath,
        "/winkelwagen/",
        "/afrekenen/",
        "/contact/",
        "/demo/brand/",
        "/beheer/",
        "/beheer/producten/",
        "/beheer/producten/nieuw/",
        "/beheer/bestellingen/",
        "/beheer/nieuws/nieuw/",
      ]) {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow, path + " op " + width + " px").toBeLessThanOrEqual(1);
      }
    },
  );
}

for (const [name, route] of [
  ...screens,
  ["kennismaken", "/kennismaken/"],
  ["herroepen", "/herroepen/"],
  ["productformulier", "/beheer/producten/nieuw/"],
]) {
  test("axe op " + name, async ({ page }, info) => {
    if (route === "/afrekenen/" || route === "/winkelwagen/")
      await addFlag(page);
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    await info.attach("axe", {
      body: JSON.stringify({
        url: route,
        rulesPassed: result.passes.length,
        violations: result.violations,
      }),
      contentType: "application/json",
    });
    const issues = result.violations.map((v) => ({
      rule: v.id,
      impact: v.impact,
      examples: v.nodes
        .slice(0, 4)
        .map((n) => ({ target: n.target, reason: n.failureSummary })),
    }));
    expect(issues, route).toEqual([]);
  });
}

test("routes, interne links, metadata en lokale afbeeldingen", async ({
  page,
  request,
  baseURL,
}) => {
  test.setTimeout(240_000);
  const links = new Set<string>();
  const assets = new Set<string>();
  const problems: string[] = [];
  for (const path of knownPaths) {
    const response = await page.goto(path.endsWith("/") ? path : path + "/");
    if (!response?.ok()) problems.push(path + " HTTP " + response?.status());
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const data = await page.evaluate(() => ({
      h1: document.querySelector("h1")?.textContent,
      links: [...document.links]
        .map((a) => a.href)
        .filter((href) => href.startsWith(location.origin + "/")),
      images: [...document.images]
        .map((i) => i.currentSrc || i.src)
        .filter((src) => src.startsWith(location.origin + "/")),
      robots: document
        .querySelector('meta[name="robots"]')
        ?.getAttribute("content"),
      title: document.title,
      description: document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content"),
    }));
    if (data.h1?.includes("niet beschikbaar"))
      problems.push(path + " onverwachte foutpagina");
    if (!data.robots?.includes("noindex") || !data.title || !data.description)
      problems.push(path + " metadata");
    data.links.forEach((url) => links.add(url.split("#")[0]));
    data.images.forEach((url) => assets.add(url));
  }
  for (const url of [...links, ...assets]) {
    const response = await request.get(url);
    if (!response.ok())
      problems.push(
        new URL(url, baseURL).pathname + " HTTP " + response.status(),
      );
    if (
      assets.has(url) &&
      !response.headers()["content-type"]?.startsWith("image/")
    )
      problems.push(url + " mist afbeeldingsinhoud");
    await response.dispose();
  }
  expect(problems).toEqual([]);
});

test("kennismaken gebruikt lokale voorbeelden en verstuurt geen formulier", async ({
  page,
}) => {
  await page.goto("/kennismaken/");
  await expect(page.getByLabel("Voorbeeldnaam")).toHaveValue("Sam Voorbeeld");
  await expect(page.getByLabel("Voorbeeldmail")).toHaveAttribute(
    "readonly",
    "",
  );
  const sent: string[] = [];
  page.on("request", (req) => {
    if (req.method() === "POST") sent.push(req.url());
  });
  await page.getByRole("button", { name: "Formulier uitproberen" }).click();
  await expect(page.getByRole("status")).toContainText(
    "geen bericht verzonden",
  );
  expect(sent).toEqual([]);
});

import { resolve } from "node:path";
import { test, expect, addFlag } from "./browser";

const photo = resolve("public/images/vlag-2.webp");
const nextPhoto = resolve("public/images/vlag-4.webp");

test("product aanmaken, foto en varianten beheren, publiceren, dupliceren en archiveren", async ({
  page,
  context,
}) => {
  await page.goto("/beheer/producten/nieuw/");
  await page
    .getByLabel("Productnaam", { exact: true })
    .fill("Vlaggenlijn ochtendzon");
  await page.getByLabel("Artikelnummer (SKU)").fill("DEMO-OCHTEND");
  await page.getByLabel("Prijs in euro").fill("21,50");
  await page.getByLabel("Voorraad", { exact: true }).fill("4");
  await page.getByRole("button", { name: "Publiceren", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Voeg voor publicatie");
  await page
    .getByLabel("Korte omschrijving", { exact: true })
    .fill("Een fictieve vlaggenlijn met twee kleurvarianten.");
  await page.getByLabel(/Varianten \(/).fill("Linnen, Oker");
  await page.getByLabel("Productafbeelding toevoegen").setInputFiles({
    name: "tekst.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Fictief bestand"),
  });
  await expect(page.locator("fieldset").getByRole("status")).toContainText(
    "Kies een JPG",
  );
  await page.getByLabel("Productafbeelding toevoegen").setInputFiles(photo);
  await expect(page.locator("fieldset img")).toHaveCount(1);
  await page.getByRole("button", { name: "Concept opslaan" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Product bewerken",
  );
  const editorURL = page.url();
  const shop = await context.newPage();
  await shop.goto("/webshop/");
  await shop.getByRole("searchbox").fill("ochtendzon");
  await expect(shop.locator(".productcard")).toHaveCount(0);
  await page.getByRole("button", { name: "Publiceren", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("gepubliceerd");
  await expect(shop.locator(".productcard")).toHaveCount(1);
  await shop.locator(".productcard").click();
  await expect(shop.getByRole("heading", { level: 1 })).toHaveText(
    "Vlaggenlijn ochtendzon",
  );
  await expect(shop.getByRole("main")).toContainText("21,50");
  await expect(shop.getByRole("main")).toContainText("4 op voorraad");
  await shop.getByLabel("Uitvoering").selectOption("Oker");
  await shop.getByRole("button", { name: "In winkelwagen" }).click();
  await expect(shop.getByRole("dialog")).toContainText("Oker");
  await shop.getByRole("button", { name: "Sluiten" }).click();
  await page.getByRole("button", { name: "Verwijderen" }).click();
  await page.getByLabel("Productafbeelding toevoegen").setInputFiles(nextPhoto);
  await expect(page.locator("fieldset img")).toHaveCount(1);
  await page.getByLabel("Prijs in euro").fill("23.25");
  await page.getByLabel("Voorraad", { exact: true }).fill("2");
  await page.getByRole("button", { name: "Publiceren", exact: true }).click();
  await expect(shop.getByRole("main")).toContainText("23,25");
  await expect(shop.getByRole("main")).toContainText("2 op voorraad");
  await page.getByRole("button", { name: "Dupliceren", exact: true }).click();
  await expect(page.getByLabel("Productnaam", { exact: true })).toHaveValue(
    "Vlaggenlijn ochtendzon (kopie)",
  );
  await expect(page.locator(".tag")).toHaveText("Concept");
  await page.goto(editorURL);
  await page.getByRole("button", { name: "Concept opslaan" }).click();
  await expect(shop.getByRole("heading", { level: 1 })).toContainText(
    "niet beschikbaar",
  );
  await page.getByRole("button", { name: "Archiveren" }).click();
  await expect(page.locator(".tag")).toHaveText("Gearchiveerd");
  await page.goto("/beheer/producten/");
  await page.getByRole("searchbox").fill("DEMO-OCHTEND");
  await expect(page.locator(".records a")).toHaveCount(1);
  await expect(page.locator(".records a")).toContainText("Gearchiveerd");
  await shop.close();
});

test("nieuwsconcept, hoofdafbeelding, publicatie, redactie en depublicatie", async ({
  page,
  context,
}) => {
  await page.goto("/beheer/nieuws/nieuw/");
  await page.getByLabel("Titel", { exact: true }).fill("Een tafel vol kleuren");
  await page
    .getByLabel("Korte introductie")
    .fill("Een fictief bericht uit de demonstratie.");
  await page
    .getByLabel("Artikeltekst")
    .fill("Sam kiest kleuren voor een vlaggenlijn.");
  await page.getByLabel("Hoofdafbeelding vervangen").setInputFiles(photo);
  await expect(page.locator("fieldset img")).toHaveCount(1);
  await page.getByRole("button", { name: "Concept opslaan" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Nieuwsbericht bewerken",
  );
  const publicSite = await context.newPage();
  await publicSite.goto("/nieuws/");
  await expect(
    publicSite.getByRole("heading", { name: "Een tafel vol kleuren" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Publiceren", exact: true }).click();
  await expect(
    publicSite.getByRole("heading", { name: "Een tafel vol kleuren" }),
  ).toBeVisible();
  await publicSite.getByRole("link", { name: /Een tafel vol kleuren/ }).click();
  await expect(publicSite.getByRole("main")).toContainText("Sam kiest kleuren");
  await page
    .getByLabel("Titel", { exact: true })
    .fill("Kleuren op de werktafel");
  await page.getByRole("button", { name: "Publiceren", exact: true }).click();
  await expect(publicSite.getByRole("heading", { level: 1 })).toHaveText(
    "Kleuren op de werktafel",
  );
  await publicSite.goto("/");
  await expect(
    publicSite.getByRole("heading", { name: "Kleuren op de werktafel" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Concept opslaan" }).click();
  await expect(
    publicSite.getByRole("heading", { name: "Kleuren op de werktafel" }),
  ).toHaveCount(0);
  await publicSite.close();
});

test("bestelling terugvinden, status wijzigen, filteren en de demo herstellen", async ({
  page,
}) => {
  const cart = await addFlag(page);
  await cart.getByRole("link", { name: "Doorgaan naar afrekenen" }).click();
  await page.getByRole("button", { name: "Demobestelling plaatsen" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "ontvangen",
  );
  const id = new URL(page.url()).searchParams.get("order")!;
  await page.goto("/beheer/");
  await page.getByRole("link", { name: new RegExp(id) }).click();
  await page
    .getByLabel("Bestelstatus", { exact: true })
    .selectOption("Gereed voor afhalen");
  await expect(page.getByRole("status")).toContainText("bijgewerkt");
  await page.goto("/beheer/bestellingen/");
  await page.getByLabel("Zoek op bestelnummer").fill(id);
  await page.getByLabel("Filter op bestelstatus").selectOption("Nieuw");
  await expect(page.getByRole("main")).toContainText(
    "Geen bestellingen gevonden",
  );
  await page
    .getByLabel("Filter op bestelstatus")
    .selectOption("Gereed voor afhalen");
  await expect(page.locator(".records a")).toHaveCount(1);
  await expect(page.locator(".records a")).toContainText(id);
  await page.goto("/demo/");
  await page
    .getByRole("button", { name: /reset|terugzetten|herstellen/i })
    .first()
    .click();
  const confirmation = page.getByRole("button", {
    name: /bevestig|ja,|definitief/i,
  });
  if (await confirmation.isVisible()) await confirmation.click();
  await page.goto("/beheer/bestellingen/");
  await expect(page.locator(".records a")).toHaveCount(1);
  await expect(page.locator(".records a")).toContainText("MW-1001");
});

test("categorie hernoemen en verplaatsen blijft zichtbaar na herladen", async ({
  page,
}) => {
  await page.goto("/beheer/producten/");
  await page.getByText("Categorieën beheren", { exact: true }).click();
  await page.getByLabel("Categorie bewerken").selectOption("Armbanden");
  await page.getByLabel("Categorienaam").fill("Koordarmbanden");
  await page.getByLabel("Hoofdcategorie").selectOption("Feest & decoratie");
  await page.getByRole("button", { name: "Categorie opslaan" }).click();
  await expect(page.getByRole("status")).toContainText("Categorie bijgewerkt");
  await page.goto("/webshop/");
  await page.getByRole("button", { name: "Feest & decoratie" }).click();
  await page
    .getByLabel("Categorie", { exact: true })
    .selectOption("Koordarmbanden");
  await expect(page.locator(".productcard")).toHaveCount(1);
  await page.locator(".productcard").click();
  await expect(page.getByRole("main")).toContainText("Koordarmbanden");
  await page.goto("/beheer/producten/p7/");
  await page.getByLabel("Prijs in euro").fill("15,50");
  await page.getByRole("button", { name: "Publiceren", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("opgeslagen");
  await page.reload();
  await expect(page.getByLabel("Prijs in euro")).toHaveValue("15.50");
});

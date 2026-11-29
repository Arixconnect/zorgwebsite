import { test, expect, addFlag, flagName, flagPath } from "./browser";

test("zoekterm, sortering, hoofdcategorie, voorraad en lege resultaten", async ({
  page,
}) => {
  await page.goto("/webshop/");
  const search = page.getByRole("searchbox", { name: "Zoek producten" });
  const cards = page.locator(".productcard");
  await expect(cards).toHaveCount(15);
  await search.fill("STIPPEN");
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText(flagName);
  await search.fill("bestaatniet");
  await expect(page.getByRole("status")).toContainText(
    "Geen producten gevonden",
  );
  await page.getByRole("button", { name: "Wis alle filters" }).click();
  await page
    .getByRole("combobox", { name: "Sorteer producten" })
    .selectOption("Prijs oplopend");
  await expect(cards.first()).toContainText("Bijtring");
  await page.getByRole("button", { name: "Feest & decoratie" }).click();
  await page
    .getByLabel("Categorie", { exact: true })
    .selectOption("Decoratie hout");
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("Uitverkocht");
  await page.getByRole("checkbox", { name: "Alleen op voorraad" }).check();
  await expect(cards).toHaveCount(0);
});

test("mobiele filters, modale focus en navigatie met toetsenbord", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/webshop/");
  const trigger = page.getByRole("button", { name: "Filters", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Productfilters" });
  await dialog
    .getByLabel("Categorie", { exact: true })
    .selectOption("Vlaggenlijnen");
  await dialog.getByRole("button", { name: /Toon 6 producten/ }).click();
  await expect(trigger).toBeFocused();
  await expect(page.locator(".productcard")).toHaveCount(6);
  const menu = page.getByRole("button", { name: "Menu openen" });
  await menu.click();
  const navigation = page.getByRole("dialog", { name: "Menu" });
  await expect(navigation.getByRole("link", { name: "Nieuws" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(navigation).toHaveCount(0);
  await expect(menu).toBeFocused();
});

test("productgalerij, hoeveelheid, voorraadgrens en bewaarde winkelwagen", async ({
  page,
}) => {
  await page.goto(flagPath);
  await page.getByRole("button", { name: "Detail", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Detail", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  const amount = page.getByLabel("Aantal", { exact: true });
  await amount.fill("3");
  await page.getByRole("button", { name: "In winkelwagen" }).click();
  await expect(amount).toBeFocused();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await amount.fill("1");
  await page.getByRole("button", { name: "In winkelwagen" }).click();
  const cart = page.getByRole("dialog");
  await cart.getByRole("button", { name: /Eén meer/ }).click();
  await expect(cart).toContainText("39,90");
  await cart.getByRole("button", { name: /Eén meer/ }).click();
  await expect(cart.getByRole("status")).toContainText("niet op voorraad");
  await cart.getByRole("link", { name: "Bekijk winkelwagen" }).click();
  await page.reload();
  await expect(page.getByRole("main")).toContainText("39,90");
  await page.getByRole("button", { name: /Eén minder/ }).click();
  await expect(page.getByRole("main")).toContainText("19,95");
  await page.getByRole("button", { name: /Verwijder/ }).click();
  await expect(page.getByRole("main")).toContainText("Je winkelwagen is leeg");
  await page.goto("/afrekenen/");
  await expect(page.getByRole("main")).toContainText("Je winkelwagen is leeg");
});

test("mislukte en geannuleerde betaling, opnieuw proberen, verzending en herroeping", async ({
  page,
}) => {
  const cart = await addFlag(page);
  await cart.getByRole("link", { name: "Doorgaan naar afrekenen" }).click();
  await page.getByLabel(/Verzenden ·/).check();
  await expect(page.getByLabel("Fictief afleveradres")).toBeVisible();
  await expect(page.getByRole("main")).toContainText("24,90");
  const outcome = page.getByLabel("Uitkomst van de demobetaling");
  for (const value of ["Mislukt", "Geannuleerd"]) {
    await outcome.selectOption(value);
    await page.getByRole("button", { name: "Demobestelling plaatsen" }).click();
    await expect(page.getByRole("status")).toContainText(
      "Demobetaling " + value.toLowerCase(),
    );
    await expect(
      page.getByRole("button", { name: "Winkelwagen, 1 artikelen" }),
    ).toBeVisible();
  }
  await outcome.selectOption("Geslaagd");
  await page.getByRole("button", { name: "Demobestelling plaatsen" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Je demobestelling is ontvangen",
  );
  const id = new URL(page.url()).searchParams.get("order");
  expect(id).toMatch(/^MW-[0-9A-F]{8}$/);
  await expect(page.getByRole("main")).toContainText(
    "Betaling geslaagd · Verzenden",
  );
  await page.goto("/herroepen/");
  await page.getByLabel("Bestelnummer", { exact: true }).fill("MW-ONBEKEND");
  await page.getByRole("button", { name: "Overeenkomst herroepen" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Controleer het bestelnummer",
  );
  await page.getByLabel("Bestelnummer", { exact: true }).fill(id!);
  await page.getByRole("button", { name: "Overeenkomst herroepen" }).click();
  await expect(page.getByRole("main")).toContainText("24,90");
  await page.getByRole("button", { name: "Herroeping bevestigen" }).click();
  await expect(page.getByRole("status")).toContainText("Ontvangstbewijs");
  await page.goto("/beheer/bestellingen/" + id + "/");
  await expect(page.getByRole("main")).toContainText(id!);
  await expect(page.getByRole("main")).toContainText("Geslaagd");
  await expect(page.getByRole("main")).toContainText("Retour aangevraagd");
});

test("afhalen en betaling in behandeling hebben een afzonderlijke betaal- en bestelstatus", async ({
  page,
}) => {
  const cart = await addFlag(page);
  await cart.getByRole("link", { name: "Doorgaan naar afrekenen" }).click();
  await expect(page.getByLabel(/Afhalen ·/)).toBeChecked();
  await expect(page.getByLabel("Fictief afleveradres")).toHaveCount(0);
  await page
    .getByLabel("Uitkomst van de demobetaling")
    .selectOption("In behandeling");
  await page.getByRole("button", { name: "Demobestelling plaatsen" }).click();
  await expect(page.getByRole("main")).toContainText(
    "Betaling in behandeling · Afhalen",
  );
  const id = new URL(page.url()).searchParams.get("order");
  await page.goto("/beheer/bestellingen/" + id + "/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(id!);
  await expect(page.getByRole("main")).toContainText("In behandeling");
});

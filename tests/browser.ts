import { test as base, expect, type Page } from "@playwright/test";

export { expect };
export const flagPath = "/webshop/product/vlaggenlijn-roze-met-stippen/";
export const flagName = "Vlaggenlijn · Roze met stippen";

export const test = base.extend<{ cleanConsole: void }>({
  cleanConsole: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      await use();
      expect(errors, "Browserconsole en JavaScript-uitzonderingen").toEqual([]);
    },
    { auto: true },
  ],
});

export async function addFlag(page: Page) {
  await page.goto(flagPath);
  await page
    .getByRole("button", { name: "In winkelwagen", exact: true })
    .click();
  const cart = page.getByRole("dialog");
  await expect(cart).toContainText(flagName);
  return cart;
}

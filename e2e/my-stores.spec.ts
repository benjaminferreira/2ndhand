import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// The sample stores are in Overland Park, so the browser runs on Chicago time
test.use({ timezoneId: "America/Chicago" });

const storeNames = (page: Page) => page.getByRole("heading", { level: 3 }).allTextContents();

test("on a weekday afternoon every store is open, closest first", async ({ page }) => {
	await page.clock.setFixedTime(new Date("2026-12-30T22:30:00Z"));
	await page.goto("/");
	await expect(page.getByText(/^Until /)).toHaveCount(3);
	expect(await storeNames(page)).toEqual(["Blessings Abound", "Ditto Overland Park", "Savers"]);
	await expect(page.getByText("Closes in 1 hr 30 min.")).toHaveCount(2);
	await expect(page.getByText("Closes in 3 hr 30 min.")).toBeVisible();
});

test("on a Sunday morning the one open store moves to the top", async ({ page }) => {
	await page.clock.setFixedTime(new Date("2026-12-27T17:00:00Z"));
	await page.goto("/");
	await expect(page.getByText("Until 7 PM")).toBeVisible();
	expect(await storeNames(page)).toEqual(["Savers", "Blessings Abound", "Ditto Overland Park"]);
	await expect(page.getByText("Opens Monday 9 AM.")).toBeVisible();
	await expect(page.getByText("Opens today 12 PM.")).toBeVisible();
});

test("the server sends the cards without a stale open or closed", async ({ request }) => {
	const html = await (await request.get("/")).text();
	expect(html).toContain("Blessings Abound");
	expect(html).not.toMatch(/Until \d/);
	expect(html).not.toContain("Closes in");
});

test("My stores passes axe with no console errors and no sideways scroll", async ({ page }) => {
	const errors: string[] = [];
	page.on("console", (message) => {
		if (message.type() === "error") errors.push(message.text());
	});
	page.on("pageerror", (error) => errors.push(error.message));
	await page.clock.setFixedTime(new Date("2026-12-30T22:30:00Z"));
	await page.goto("/");
	await expect(page.getByText(/^Until /)).toHaveCount(3);

	expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
	expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
	expect(errors).toEqual([]);
});

test("picking a category reorders the stores and passes axe while picked", async ({ page }) => {
	await page.clock.setFixedTime(new Date("2026-12-30T22:30:00Z"));
	await page.goto("/");
	await expect(page.getByText(/^Until /)).toHaveCount(3);

	// Kids clothes is loved at Blessings Abound and Savers, and Ditto has no ratings for it
	await page.getByRole("button", { name: "Kids clothes" }).click();
	await expect(page.getByRole("button", { name: "Kids clothes", pressed: true })).toBeVisible();
	await expect(page.getByText("Filters applied. Showing matching stores first.")).toBeVisible();
	expect(await storeNames(page)).toEqual(["Blessings Abound", "Savers", "Ditto Overland Park"]);
	expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

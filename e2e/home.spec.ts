import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the home page loads cleanly and passes axe", async ({ page }) => {
	const errors: string[] = [];
	page.on("console", (message) => {
		if (message.type() === "error") errors.push(message.text());
	});
	page.on("pageerror", (error) => errors.push(error.message));

	await page.goto("/");

	await expect(page.getByRole("heading", { level: 1, name: "2ndhand" })).toBeVisible();

	const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	expect(overflow).toBeLessThanOrEqual(0);

	const results = await new AxeBuilder({ page }).analyze();
	expect(results.violations).toEqual([]);

	expect(errors).toEqual([]);
});

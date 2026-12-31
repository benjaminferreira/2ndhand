import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the home page loads cleanly and passes axe", async ({ page }) => {
	const errors: string[] = [];
	page.on("console", (message) => {
		if (message.type() === "error") errors.push(message.text());
	});
	page.on("pageerror", (error) => errors.push(error.message));

	await page.goto("/");

	await expect(page.getByRole("heading", { level: 1, name: "My stores" })).toBeVisible();

	const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	expect(overflow).toBeLessThanOrEqual(0);

	const results = await new AxeBuilder({ page }).analyze();
	expect(results.violations).toEqual([]);

	expect(errors).toEqual([]);
});

test("the home page uses the app fonts and draws the wave divider", async ({ page }) => {
	await page.goto("/");

	const heading = page.getByRole("heading", { level: 1, name: "My stores" });
	await expect(heading).toHaveCSS("font-family", /Fredoka/);
	await expect(page.getByText("No filters. Showing closest stores first.")).toHaveCSS("font-family", /Figtree/);

	const wave = page.locator(".wave");
	await expect(wave).toHaveAttribute("aria-hidden", "true");
	await expect(wave).toHaveCSS("mask-image", /wave/);
	expect(await wave.evaluate((el) => el.getBoundingClientRect().height)).toBe(14);
});

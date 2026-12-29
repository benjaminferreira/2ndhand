import { expect, test } from "vitest";
import { CATEGORIES } from "./categories";
import { DEPARTMENTS } from "./departments";

test("there are 24 categories with no repeated names", () => {
	expect(CATEGORIES).toHaveLength(24);
	expect(new Set(CATEGORIES.map((c) => c.name)).size).toBe(24);
});

test("each department has the categories PRODUCT.md and the store map mockup give it", () => {
	const count = (id: string) => CATEGORIES.filter((c) => c.department === id).length;
	expect(DEPARTMENTS.map((d) => count(d.id))).toEqual([9, 5, 5, 3, 2]);
});

test("categories are grouped by department in store map order", () => {
	const order = DEPARTMENTS.map((d) => d.id);
	const indexes = CATEGORIES.map((c) => order.indexOf(c.department));
	expect(indexes).toEqual([...indexes].sort((a, b) => a - b));
});

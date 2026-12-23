import { describe, expect, test } from "vitest";
import { isWeekday } from "./types";

describe("isWeekday", () => {
	test("accepts whole numbers from 0 (Sunday) through 6 (Saturday)", () => {
		expect([0, 1, 2, 3, 4, 5, 6].every(isWeekday)).toBe(true);
	});

	test("rejects numbers outside the week and fractions", () => {
		expect(isWeekday(-1)).toBe(false);
		expect(isWeekday(7)).toBe(false);
		expect(isWeekday(2.5)).toBe(false);
	});
});

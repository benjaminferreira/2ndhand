import { describe, expect, test } from "vitest";
import { mostLoveIt, mostSkipIt, totalRatings } from "./counts";

describe("totalRatings", () => {
	test("adds up all three answers", () => {
		expect(totalRatings({ love: 6, fine: 1, skip: 1 })).toBe(8);
		expect(totalRatings({ love: 0, fine: 0, skip: 0 })).toBe(0);
	});
});

describe("mostLoveIt", () => {
	test("a single Love it is enough", () => {
		expect(mostLoveIt({ love: 1, fine: 0, skip: 0 })).toBe(true);
	});

	test("exactly half isn't most", () => {
		expect(mostLoveIt({ love: 2, fine: 2, skip: 0 })).toBe(false);
		expect(mostLoveIt({ love: 1, fine: 0, skip: 1 })).toBe(false);
	});

	test("one more than half is most", () => {
		expect(mostLoveIt({ love: 3, fine: 1, skip: 1 })).toBe(true);
	});

	test("no ratings is never loved", () => {
		expect(mostLoveIt({ love: 0, fine: 0, skip: 0 })).toBe(false);
	});
});

describe("mostSkipIt", () => {
	test("counts Skip it the same way", () => {
		expect(mostSkipIt({ love: 0, fine: 1, skip: 3 })).toBe(true);
		expect(mostSkipIt({ love: 1, fine: 1, skip: 2 })).toBe(false);
		expect(mostSkipIt({ love: 0, fine: 0, skip: 0 })).toBe(false);
	});
});

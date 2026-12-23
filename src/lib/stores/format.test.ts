import { describe, expect, test } from "vitest";
import { describeStatus, formatClock, formatDuration } from "./format";
import { CHICAGO, giveBackBarnHours, hangerRowHours } from "./hours.fixtures";
import { getOpenStatus } from "./hours";

const SUNDAY_2_15_PM = new Date("2026-10-25T19:15:00Z");

describe("formatClock", () => {
	test("drops the minutes on whole hours and handles noon and midnight", () => {
		expect(formatClock(960)).toBe("4 PM");
		expect(formatClock(630)).toBe("10:30 AM");
		expect(formatClock(0)).toBe("12 AM");
		expect(formatClock(720)).toBe("12 PM");
		expect(formatClock(1440)).toBe("12 AM");
	});
});

describe("formatDuration", () => {
	test("says hours and minutes, leaving out a zero part", () => {
		expect(formatDuration(105)).toBe("1 hr 45 min");
		expect(formatDuration(60)).toBe("1 hr");
		expect(formatDuration(45)).toBe("45 min");
	});
});

describe("describeStatus", () => {
	test("gives the badge words for open, closed and unknown", () => {
		expect(describeStatus(getOpenStatus(giveBackBarnHours, CHICAGO, SUNDAY_2_15_PM))).toBe("Until 4 PM");
		expect(describeStatus(getOpenStatus(hangerRowHours, CHICAGO, SUNDAY_2_15_PM))).toBe("Opens Monday 10 AM");
		expect(describeStatus({ state: "unknown" })).toBe("Hours unknown");
	});
});

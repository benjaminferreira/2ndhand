import { describe, expect, test } from "vitest";
import { describeNextOpening } from "./format";
import { CHICAGO, giveBackBarnHours, hangerRowHours, thirdShelfHours, weekOf } from "./hours.fixtures";
import { getLocalTime, getOpenStatus } from "./hours";

// Chicago is on daylight time (UTC-5) until Nov 1, 2026, then standard time (UTC-6)
const SUNDAY_2_15_PM = new Date("2026-10-25T19:15:00Z");
const SUNDAY_NOON = new Date("2026-10-25T17:00:00Z");
const SUNDAY_4_PM = new Date("2026-10-25T21:00:00Z");

describe("getLocalTime", () => {
	test("reads the weekday and minutes in the store's zone", () => {
		expect(getLocalTime(SUNDAY_2_15_PM, CHICAGO)).toEqual({ weekday: 0, minutes: 855 });
		// 05:00Z is midnight in Chicago during daylight time, and must read 0, not 24
		expect(getLocalTime(new Date("2026-10-26T05:00:00Z"), CHICAGO)).toEqual({ weekday: 1, minutes: 0 });
	});

	test("follows the daylight saving change on Nov 1, 2026", () => {
		expect(getLocalTime(new Date("2026-11-01T19:15:00Z"), CHICAGO)).toEqual({ weekday: 0, minutes: 795 });
		expect(getLocalTime(new Date("2026-11-01T20:15:00Z"), CHICAGO)).toEqual({ weekday: 0, minutes: 855 });
	});
});

describe("getOpenStatus", () => {
	test("an open store reports when it closes and how long is left", () => {
		expect(getOpenStatus(giveBackBarnHours, CHICAGO, SUNDAY_2_15_PM)).toEqual({
			state: "open",
			closesAt: 960,
			minutesLeft: 105,
		});
	});

	test("a store is open at the exact opening minute and closed at the exact closing minute", () => {
		expect(getOpenStatus(giveBackBarnHours, CHICAGO, SUNDAY_NOON).state).toBe("open");
		expect(getOpenStatus(giveBackBarnHours, CHICAGO, SUNDAY_4_PM)).toEqual({
			state: "closed",
			opensAt: 600,
			opensWeekday: 1,
			daysAhead: 1,
			minutesUntil: 1440 + 600 - 960,
		});
	});

	test("a store about to open today reports the wait", () => {
		const oneMinuteBefore = new Date("2026-10-25T16:59:00Z");
		expect(getOpenStatus(giveBackBarnHours, CHICAGO, oneMinuteBefore)).toEqual({
			state: "closed",
			opensAt: 720,
			opensWeekday: 0,
			daysAhead: 0,
			minutesUntil: 1,
		});
	});

	test("a store closed all day gets its next opening", () => {
		expect(getOpenStatus(hangerRowHours, CHICAGO, SUNDAY_2_15_PM)).toEqual({
			state: "closed",
			opensAt: 600,
			opensWeekday: 1,
			daysAhead: 1,
			minutesUntil: 1440 + 600 - 855,
		});
	});

	test("a closed weekday skips ahead to the next open day", () => {
		const mondayAt11 = new Date("2026-10-26T16:00:00Z");
		const status = getOpenStatus(thirdShelfHours, CHICAGO, mondayAt11);
		expect(status.state).toBe("closed");
		if (status.state === "closed") {
			expect(status.opensWeekday).toBe(2);
			expect(status.daysAhead).toBe(1);
			expect(describeNextOpening(status)).toBe("Opens Tuesday 10 AM");
		}
	});

	test("split hours: closed over lunch, then opens again the same day", () => {
		// Listed out of order on purpose
		const hours = weekOf({
			1: [
				{ opens: 13 * 60, closes: 17 * 60 },
				{ opens: 9 * 60, closes: 12 * 60 },
			],
		});
		const mondayAt12_30 = new Date("2026-10-26T17:30:00Z");
		expect(getOpenStatus(hours, CHICAGO, mondayAt12_30)).toEqual({
			state: "closed",
			opensAt: 780,
			opensWeekday: 1,
			daysAhead: 0,
			minutesUntil: 30,
		});
		const mondayAt10 = new Date("2026-10-26T15:00:00Z");
		expect(getOpenStatus(hours, CHICAGO, mondayAt10).state).toBe("open");
	});

	test("a store open only one day a week waits for next week once today is over", () => {
		const hours = weekOf({ 0: [{ opens: 10 * 60, closes: 12 * 60 }] });
		const status = getOpenStatus(hours, CHICAGO, SUNDAY_2_15_PM);
		expect(status.state).toBe("closed");
		if (status.state === "closed") {
			expect(status.daysAhead).toBe(7);
			expect(describeNextOpening(status)).toBe("Opens next Sunday 10 AM");
		}
	});

	test("the store's own time zone decides, not the viewer's", () => {
		// Same instant: 2:15 PM in Chicago, 12:15 PM in Los Angeles. A 1 PM opening has passed in one and not the other
		const hours = weekOf({ 0: [{ opens: 13 * 60, closes: 18 * 60 }] });
		expect(getOpenStatus(hours, CHICAGO, SUNDAY_2_15_PM).state).toBe("open");
		expect(getOpenStatus(hours, "America/Los_Angeles", SUNDAY_2_15_PM).state).toBe("closed");
	});

	test("missing or empty hours are unknown, not closed", () => {
		expect(getOpenStatus(null, CHICAGO, SUNDAY_2_15_PM)).toEqual({ state: "unknown" });
		expect(getOpenStatus(weekOf({}), CHICAGO, SUNDAY_2_15_PM)).toEqual({ state: "unknown" });
	});
});

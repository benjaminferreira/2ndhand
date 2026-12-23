import { isWeekday, type TimeRange, type Weekday, type WeekHours } from "./types";

/**
 * What a store is doing at one moment.
 * "unknown" covers a store with no hours entered, or hours with no open day at all.
 */
export type OpenStatus =
	| {
			state: "open";
			/** Minutes after midnight when it closes today */
			closesAt: number;
			/** Whole minutes left until it closes */
			minutesLeft: number;
	  }
	| {
			state: "closed";
			/** Minutes after midnight when it next opens */
			opensAt: number;
			/** Weekday of the next opening */
			opensWeekday: Weekday;
			/** 0 is later today, 1 is tomorrow, up to 7 for the same day next week */
			daysAhead: number;
			/** Whole minutes from now until it opens */
			minutesUntil: number;
	  }
	| { state: "unknown" };

const WEEKDAY_BY_SHORT_NAME: Record<string, Weekday> = {
	Sun: 0,
	Mon: 1,
	Tue: 2,
	Wed: 3,
	Thu: 4,
	Fri: 5,
	Sat: 6,
};

const MINUTES_PER_DAY = 1440;

/**
 * The weekday and minutes after midnight at a given moment, in a given time zone.
 * Going through Intl keeps this correct across daylight saving changes.
 *
 * @example
 * getLocalTime(new Date("2026-10-25T19:15:00Z"), "America/Chicago");
 * // { weekday: 0, minutes: 855 }  (Sunday, 2:15 PM)
 */
export function getLocalTime(now: Date, timeZone: string): { weekday: Weekday; minutes: number } {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone,
		weekday: "short",
		hour: "numeric",
		minute: "numeric",
		hourCycle: "h23",
	}).formatToParts(now);

	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
	const weekday = WEEKDAY_BY_SHORT_NAME[get("weekday")];
	if (weekday === undefined) throw new Error(`Could not read the weekday for time zone ${timeZone}`);

	// Some engines report midnight as 24, so wrap it
	const hour = Number(get("hour")) % 24;
	return { weekday, minutes: hour * 60 + Number(get("minute")) };
}

/** Copies a day's ranges, ordered by opening time, so callers never depend on input order */
function sortedRanges(ranges: TimeRange[]): TimeRange[] {
	return [...ranges].sort((a, b) => a.opens - b.opens);
}

/** True when the hours have at least one open period in the week */
function hasAnyOpenDay(hours: WeekHours): boolean {
	return Object.values(hours).some((ranges) => ranges.length > 0);
}

/**
 * Whether a store is open at a moment, and either when it closes or when it next opens.
 * Looks up to a full week ahead, so a store that is closed all day still gets a next opening.
 *
 * @example
 * getOpenStatus(hours, "America/Chicago", new Date("2026-10-25T19:15:00Z"));
 * // { state: "open", closesAt: 960, minutesLeft: 105 }
 */
export function getOpenStatus(hours: WeekHours | null, timeZone: string, now: Date): OpenStatus {
	if (hours === null || !hasAnyOpenDay(hours)) return { state: "unknown" };

	const { weekday, minutes } = getLocalTime(now, timeZone);

	// Open right now?
	const current = sortedRanges(hours[weekday]).find((r) => minutes >= r.opens && minutes < r.closes);
	if (current) {
		return { state: "open", closesAt: current.closes, minutesLeft: current.closes - minutes };
	}

	// Otherwise find the next opening. daysAhead 7 is the same weekday next week,
	// which also covers a store whose only open day is today but already over.
	for (let daysAhead = 0; daysAhead <= 7; daysAhead++) {
		const day = (weekday + daysAhead) % 7;
		if (!isWeekday(day)) break;
		const next = sortedRanges(hours[day]).find((r) => daysAhead > 0 || r.opens > minutes);
		if (next) {
			return {
				state: "closed",
				opensAt: next.opens,
				opensWeekday: day,
				daysAhead,
				minutesUntil: daysAhead * MINUTES_PER_DAY + next.opens - minutes,
			};
		}
	}

	return { state: "unknown" };
}

import type { StoreFacts } from "@/content/slots";
import type { StoreRatings } from "@/lib/storeMap/fill";

/** Day of the week. 0 is Sunday, to match Date.getDay() */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * One open period in a day, in minutes after midnight, in the store's own time zone.
 * `closes` is exclusive, so a store that closes at 5 PM is closed at exactly 5:00 PM.
 * Closing past midnight is not supported yet.
 */
export interface TimeRange {
	/** Minutes after midnight when the store opens */
	opens: number;
	/** Minutes after midnight when the store closes (1440 means midnight) */
	closes: number;
}

/**
 * A full week of hours. An empty array means closed that day.
 * More than one range on a day covers split hours (for example, closed for lunch).
 */
export type WeekHours = Record<Weekday, TimeRange[]>;

/** A thrift store and what's known about it. */
export interface Store {
	/** Stable id, used in the store page's address */
	id: string;
	/** Shown name */
	name: string;
	/** Street address, for Open in Maps */
	address: string;
	/** Travel time from home, in minutes */
	minutesAway: number;
	/** The store's time zone, like "America/Chicago" */
	timeZone: string;
	/** Its week of hours, or null when nobody has entered them */
	hours: WeekHours | null;
	/** The four store basics */
	facts: StoreFacts;
	/** Rating counts by category */
	ratings: StoreRatings;
}

/**
 * True when a number is a valid weekday, 0 through 6.
 *
 * @example
 * 	isWeekday(3); // true
 * 	isWeekday(7); // false
 */
export function isWeekday(value: number): value is Weekday {
	return Number.isInteger(value) && value >= 0 && value <= 6;
}

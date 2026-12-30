import type { OpenStatus } from "./hours";
import type { Weekday } from "./types";

const WEEKDAY_NAMES: Record<Weekday, string> = {
	0: "Sunday",
	1: "Monday",
	2: "Tuesday",
	3: "Wednesday",
	4: "Thursday",
	5: "Friday",
	6: "Saturday",
};

/**
 * Minutes after midnight as a clock time. Whole hours drop the minutes.
 *
 * @example
 * formatClock(960); // "4 PM"
 * formatClock(630); // "10:30 AM"
 */
export function formatClock(minutes: number): string {
	const hour24 = Math.floor(minutes / 60) % 24;
	const minute = minutes % 60;
	const suffix = hour24 >= 12 ? "PM" : "AM";
	const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
	return minute === 0 ? `${hour12} ${suffix}` : `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

/**
 * A weekday and clock time, for the "right now" label on My stores.
 *
 * @example
 * formatWeekdayTime(0, 855); // "Sunday, 2:15 PM"
 */
export function formatWeekdayTime(weekday: Weekday, minutes: number): string {
	return `${WEEKDAY_NAMES[weekday]}, ${formatClock(minutes)}`;
}

/**
 * A length of time in words.
 *
 * @example
 * formatDuration(105); // "1 hr 45 min"
 */
export function formatDuration(totalMinutes: number): string {
	const hours = Math.floor(totalMinutes / 60);
	const minutes = totalMinutes % 60;
	if (hours === 0) return `${minutes} min`;
	if (minutes === 0) return `${hours} hr`;
	return `${hours} hr ${minutes} min`;
}

/**
 * Short badge text for a store's status.
 *
 * @example
 * describeStatus({ state: "open", closesAt: 960, minutesLeft: 105 }); // "Until 4 PM"
 */
export function describeStatus(status: OpenStatus): string {
	if (status.state === "open") return `Until ${formatClock(status.closesAt)}`;
	if (status.state === "closed") return describeNextOpening(status);
	return "Hours unknown";
}

/**
 * When a closed store next opens, in words.
 *
 * @example
 * // later today:  "Opens today 5 PM"
 * // next day:     "Opens Monday 10 AM"
 * // a week later: "Opens next Sunday 12 PM"
 */
export function describeNextOpening(status: Extract<OpenStatus, { state: "closed" }>): string {
	const time = formatClock(status.opensAt);
	if (status.daysAhead === 0) return `Opens today ${time}`;
	const name = WEEKDAY_NAMES[status.opensWeekday];
	if (status.daysAhead === 7) return `Opens next ${name} ${time}`;
	return `Opens ${name} ${time}`;
}

/**
 * The line under a store's name about its hours: time left while open, the next opening while
 * closed.
 *
 * @example
 * 	describeTimeLeft({ state: "open", closesAt: 1080, minutesLeft: 90 }); // "Closes in 1 hr 30 min."
 */
export function describeTimeLeft(status: OpenStatus): string {
	if (status.state === "open") return `Closes in ${formatDuration(status.minutesLeft)}.`;
	if (status.state === "closed") return `${describeNextOpening(status)}.`;
	return "Hours not known yet.";
}

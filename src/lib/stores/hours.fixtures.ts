import type { TimeRange, WeekHours } from "./types";

/** Test-only store hours, all in Chicago. Times are minutes after midnight */

const range = (opens: number, closes: number): TimeRange[] => [{ opens, closes }];
const closed: TimeRange[] = [];

/** Builds a week where Sunday has its own hours and Monday through Saturday share one */
const week = (sunday: TimeRange[], rest: TimeRange[]): WeekHours => ({
	0: sunday,
	1: rest,
	2: rest,
	3: rest,
	4: rest,
	5: rest,
	6: rest,
});

export const CHICAGO = "America/Chicago";

/** Sunday 12 PM to 4 PM, other days 10 AM to 6 PM */
export const giveBackBarnHours = week(range(720, 960), range(600, 1080));

/** Closed Sunday, other days 10 AM to 6 PM */
export const hangerRowHours = week(closed, range(600, 1080));

/** Closed Monday, Thursday until 8 PM, Sunday 11 AM to 5 PM */
export const thirdShelfHours: WeekHours = {
	0: range(660, 1020),
	1: closed,
	2: range(600, 1080),
	3: range(600, 1080),
	4: range(600, 1200),
	5: range(600, 1080),
	6: range(600, 1080),
};

/** Builds a week where every day is closed except the ones given */
export const weekOf = (days: Partial<WeekHours>): WeekHours => ({
	0: [],
	1: [],
	2: [],
	3: [],
	4: [],
	5: [],
	6: [],
	...days,
});

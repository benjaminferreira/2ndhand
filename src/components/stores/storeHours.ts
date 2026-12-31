import type { WeekHours } from "@/lib/stores/types";

/** Props shared by OpenBadge and HoursLine. */
export interface StoreHoursProps {
	/** The store's week of hours, or null when nobody has entered them */
	hours: WeekHours | null;
	/** The store's time zone, like "America/Chicago" */
	timeZone: string;
}

/** Why the hours parts render only in the browser, shown in React's dev warning when it defers them */
export const BROWSER_ONLY_REASON =
	"Open or closed depends on the current time, and a prerendered page would show the time it was built.";

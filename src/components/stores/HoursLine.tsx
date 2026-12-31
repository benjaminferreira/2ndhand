"use client";

import { use } from "react";
import { browser } from "react-dom";
import useNow from "@/hooks/useNow";
import { describeTimeLeft } from "@/lib/stores/format";
import { getOpenStatus } from "@/lib/stores/hours";
import { BROWSER_ONLY_REASON, type StoreHoursProps } from "./storeHours";

/**
 * HoursLine, the words under a store's name about its hours: "Closes in 1 hr 30 min." or "Opens
 * Monday 10 AM." Render it inside a `<Suspense>`, the same as OpenBadge.
 *
 * @example
 * 	<Suspense fallback={null}><HoursLine hours={store.hours} timeZone={store.timeZone} /></Suspense>
 */
export default function HoursLine({ hours, timeZone }: StoreHoursProps) {
	use(browser(BROWSER_ONLY_REASON));
	const status = getOpenStatus(hours, timeZone, useNow());
	return <p className="text-sm font-bold">{describeTimeLeft(status)}</p>;
}

"use client";

import { SparkleIcon } from "@phosphor-icons/react";
import { use } from "react";
import { browser } from "react-dom";
import useNow from "@/hooks/useNow";
import { describeStatus } from "@/lib/stores/format";
import { getOpenStatus } from "@/lib/stores/hours";
import { BROWSER_ONLY_REASON, type StoreHoursProps } from "./storeHours";

/**
 * OpenBadge, the "Until 6 PM" pill on an open store's card. Closed stores and stores with no hours
 * get no badge. Render it inside a `<Suspense>`, because it waits for the browser's clock.
 *
 * @example
 * 	<Suspense fallback={null}><OpenBadge hours={store.hours} timeZone={store.timeZone} /></Suspense>
 */
export default function OpenBadge({ hours, timeZone }: StoreHoursProps) {
	use(browser(BROWSER_ONLY_REASON));
	const status = getOpenStatus(hours, timeZone, useNow());
	if (status.state !== "open") return null;
	return (
		<span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-open px-3 font-head text-[0.85rem] font-semibold whitespace-nowrap">
			<SparkleIcon size={15} weight="bold" aria-hidden="true" />
			{describeStatus(status)}
		</span>
	);
}

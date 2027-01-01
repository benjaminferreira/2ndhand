"use client";

import { use } from "react";
import { browser } from "react-dom";
import type { CategoryName } from "@/content/categories";
import useNow from "@/hooks/useNow";
import { getOpenStatus } from "@/lib/stores/hours";
import { orderStores } from "@/lib/stores/order";
import type { Store } from "@/lib/stores/types";
import StoreCard from "./StoreCard";
import { BROWSER_ONLY_REASON } from "./storeHours";

interface MyStoresListProps {
	/** Her stores, in any order */
	stores: readonly Store[];
	/** Her picked categories */
	picked: readonly CategoryName[];
}

/**
 * MyStoresList, her stores as cards: open first, then the most picks loved, then the closest.
 * Open depends on the browser's clock, so render it inside a `<Suspense>` with StoreListFallback.
 *
 * @example
 * 	<Suspense fallback={<StoreListFallback stores={stores} picked={[]} />}>
 * 		<MyStoresList stores={stores} picked={[]} />
 * 	</Suspense>
 */
export default function MyStoresList({ stores, picked }: MyStoresListProps) {
	use(browser(BROWSER_ONLY_REASON));
	const now = useNow();
	if (stores.length === 0) return <p className="text-ink-soft">No stores yet.</p>;
	const withOpen = stores.map((store) => ({
		...store,
		open: getOpenStatus(store.hours, store.timeZone, now).state === "open",
	}));
	return (
		<div className="grid gap-3">
			{orderStores(withOpen, picked).map((store) => (
				<StoreCard key={store.id} store={store} picked={picked} />
			))}
		</div>
	);
}

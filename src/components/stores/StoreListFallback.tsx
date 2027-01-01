import type { CategoryName } from "@/content/categories";
import type { Store } from "@/lib/stores/types";
import StoreCard from "./StoreCard";

interface StoreListFallbackProps {
	/** Her stores, in any order */
	stores: readonly Store[];
	/** Her picked categories */
	picked: readonly CategoryName[];
}

/**
 * StoreListFallback, the cards shown before the browser knows the time: closest first, with no
 * open badges yet. MyStoresList replaces it a moment later.
 */
export default function StoreListFallback({ stores, picked }: StoreListFallbackProps) {
	if (stores.length === 0) return <p className="text-ink-soft">No stores yet.</p>;
	const closestFirst = [...stores].sort((a, b) => a.minutesAway - b.minutesAway);
	return (
		<div className="grid gap-3">
			{closestFirst.map((store) => (
				<StoreCard key={store.id} store={store} picked={picked} />
			))}
		</div>
	);
}

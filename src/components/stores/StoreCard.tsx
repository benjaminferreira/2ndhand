import { Suspense } from "react";
import type { CategoryName } from "@/content/categories";
import DeptDot from "@/components/ui/DeptDot";
import { storeMap } from "@/lib/storeMap/fill";
import { cardLines, describeStoreMap } from "@/lib/stores/describe";
import type { Store } from "@/lib/stores/types";
import HoursLine from "./HoursLine";
import OpenBadge from "./OpenBadge";
import StoreBasics from "./StoreBasics";
import StoreMap from "./StoreMap";

interface StoreCardProps {
	/** The store to show */
	store: Store;
	/** Her picked categories, which change what the map and the words say */
	picked: readonly CategoryName[];
}

/**
 * StoreCard, one store on My stores: its map, name and distance, open badge and hours, the four
 * basics, and words about her picks.
 *
 * @example
 * 	<StoreCard store={store} picked={["Baby clothes"]} />
 */
export default function StoreCard({ store, picked }: StoreCardProps) {
	const rooms = storeMap(store.ratings, picked);
	return (
		<article className="flex gap-3 rounded-card bg-surface px-4 py-3.5" aria-labelledby={`store-${store.id}`}>
			<div className="pt-0.5">
				<StoreMap rooms={rooms} />
				<span className="sr-only">{describeStoreMap(store.name, rooms)}</span>
			</div>
			<div className="grid min-w-0 flex-1 gap-2">
				<div className="flex items-start justify-between gap-2">
					<div>
						<h3 id={`store-${store.id}`} className="text-base leading-tight">
							{store.name}
						</h3>
						<p className="text-sm font-semibold text-ink-soft">{store.minutesAway} min away</p>
					</div>
					<Suspense fallback={null}>
						<OpenBadge hours={store.hours} timeZone={store.timeZone} />
					</Suspense>
				</div>
				<Suspense fallback={<p className="text-sm font-bold">&nbsp;</p>}>
					<HoursLine hours={store.hours} timeZone={store.timeZone} />
				</Suspense>
				<StoreBasics storeName={store.name} facts={store.facts} />
				{cardLines(store.ratings, picked).map((line) => (
					<p key={line.text} className="flex min-h-5.5 items-center gap-2 text-sm font-semibold">
						{line.department && <DeptDot department={line.department} />}
						{line.text}
					</p>
				))}
			</div>
		</article>
	);
}

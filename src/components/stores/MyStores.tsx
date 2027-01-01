"use client";

import { Suspense, useState } from "react";
import CategoryPins from "@/components/picker/CategoryPins";
import WaveDivider from "@/components/ui/WaveDivider";
import type { CategoryName } from "@/content/categories";
import type { Store } from "@/lib/stores/types";
import MyStoresList from "./MyStoresList";
import StoreListFallback from "./StoreListFallback";

interface MyStoresProps {
	/** Her stores, in any order */
	stores: readonly Store[];
	/** Her pinned categories */
	pinned: readonly CategoryName[];
}

/**
 * MyStores, the body of the home page: the pinned categories, then her stores. Picking a category
 * reorders the stores and changes what their maps and words say.
 *
 * @example
 * 	<MyStores stores={SAMPLE_STORES} pinned={DEFAULT_PINNED} />
 */
export default function MyStores({ stores, pinned }: MyStoresProps) {
	const [picked, setPicked] = useState<CategoryName[]>([]);
	const toggle = (category: CategoryName) =>
		setPicked((current) =>
			current.includes(category) ? current.filter((c) => c !== category) : [...current, category],
		);

	return (
		<>
			<CategoryPins pinned={pinned} picked={picked} onToggle={toggle} />
			<WaveDivider />
			<section aria-labelledby="stores-heading">
				<h2 id="stores-heading" className="sr-only">
					Stores
				</h2>
				<p className="mb-3 text-ink-soft" aria-live="polite">
					{picked.length > 0
						? "Filters applied. Showing matching stores first."
						: "No filters. Showing closest stores first."}
				</p>
				<Suspense fallback={<StoreListFallback stores={stores} picked={picked} />}>
					<MyStoresList stores={stores} picked={picked} />
				</Suspense>
			</section>
		</>
	);
}

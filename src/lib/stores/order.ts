import type { CategoryName } from "@/content/categories";
import { mostLoveIt } from "@/lib/ratings/counts";
import type { StoreRatings } from "@/lib/storeMap/fill";

/** The parts of a store that decide its place on My stores. */
export interface OrderableStore {
	/** Shown name, used as the last tie-break */
	name: string;
	/** Whether it's open right now */
	open: boolean;
	/** Travel time from home, in minutes */
	minutesAway: number;
	/** Rating counts by category */
	ratings: StoreRatings;
}

/**
 * How many of the picked categories most people love at this store.
 *
 * @example
 * 	lovedPickCount({ Toys: { love: 3, fine: 0, skip: 0 } }, ["Toys", "Books"]); // 1
 */
export function lovedPickCount(ratings: StoreRatings, picked: readonly CategoryName[]): number {
	return picked.filter((name) => {
		const counts = ratings[name];
		return counts !== undefined && mostLoveIt(counts);
	}).length;
}

/**
 * My stores order: open stores first, then the most picked categories loved, then the closest,
 * then by name. Returns a new array and leaves the input alone.
 *
 * @example
 * 	orderStores(stores, ["Baby clothes"])[0].name;
 */
export function orderStores<T extends OrderableStore>(stores: readonly T[], picked: readonly CategoryName[]): T[] {
	return [...stores].sort(
		(a, b) =>
			Number(b.open) - Number(a.open) ||
			lovedPickCount(b.ratings, picked) - lovedPickCount(a.ratings, picked) ||
			a.minutesAway - b.minutesAway ||
			a.name.localeCompare(b.name, "en"),
	);
}

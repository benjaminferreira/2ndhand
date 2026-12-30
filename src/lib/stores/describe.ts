import { CATEGORIES, type CategoryName } from "@/content/categories";
import { DEPARTMENTS, type DepartmentId } from "@/content/departments";
import { FACT_WORDS, PRICE_WORDS, SLOTS, type StoreFacts } from "@/content/slots";
import { totalRatings } from "@/lib/ratings/counts";
import type { Room, StoreRatings } from "@/lib/storeMap/fill";

/** One line of words on a store card. */
export interface CardLine {
	/** The department whose dot starts the line, or null for a line about the whole store */
	department: DepartmentId | null;
	/** The sentence shown */
	text: string;
}

/**
 * The words under a store card's name. With picks, one line per picked category, in category
 * order. With no picks, "No ratings yet." for a store nobody has rated, and nothing otherwise,
 * because the store map already says what the store is loved for.
 *
 * @example
 * 	cardLines({ "Baby clothes": { love: 6, fine: 1, skip: 1 } }, ["Baby clothes"]);
 * 	// [{ department: "kids", text: "Baby clothes: 6 of 8 love it." }]
 */
export function cardLines(ratings: StoreRatings, picked: readonly CategoryName[]): CardLine[] {
	if (picked.length === 0) {
		const anyRated = Object.values(ratings).some((counts) => counts !== undefined && totalRatings(counts) > 0);
		return anyRated ? [] : [{ department: null, text: "No ratings yet." }];
	}
	return CATEGORIES.filter((c) => picked.includes(c.name)).map(({ name, department }) => {
		const counts = ratings[name];
		const text =
			counts !== undefined && totalRatings(counts) > 0
				? `${name}: ${counts.love} of ${totalRatings(counts)} love it.`
				: `${name}: no ratings yet.`;
		return { department, text };
	});
}

/**
 * What a screen reader hears for a store's map: the store, then its loved departments.
 *
 * @example
 * 	describeStoreMap("Maple Street Thrift", storeMap(ratings));
 * 	// "Store map for Maple Street Thrift. Loved: Clothes, Kids."
 */
export function describeStoreMap(storeName: string, rooms: readonly Room[]): string {
	const loved = DEPARTMENTS.filter((d) => rooms.some((room) => room.department === d.id && room.state === "loved"));
	const summary = loved.length > 0 ? `Loved: ${loved.map((d) => d.name).join(", ")}.` : "Nothing loved yet.";
	return `Store map for ${storeName}. ${summary}`;
}

/**
 * What a screen reader hears for a store's basics row, all four in card order.
 *
 * @example
 * 	describeBasics("Savers", { rooms: "yes", cards: "yes", price: 2, restroom: "unknown" });
 * 	// "Store basics for Savers: changing rooms yes, takes cards yes, price medium, restrooms not known yet."
 */
export function describeBasics(storeName: string, facts: StoreFacts): string {
	const parts = SLOTS.map((slot) => {
		const word = slot.key === "price" ? PRICE_WORDS[facts.price] : FACT_WORDS[facts[slot.key]];
		return `${slot.name.toLowerCase()} ${word}`;
	});
	return `Store basics for ${storeName}: ${parts.join(", ")}.`;
}

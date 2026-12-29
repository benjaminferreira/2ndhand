import { CATEGORIES, type CategoryName } from "@/content/categories";
import { DEPARTMENTS, type DepartmentId } from "@/content/departments";
import { mostLoveIt, mostSkipIt, totalRatings, type RatingCounts } from "@/lib/ratings/counts";

/** A store's rating counts, by category. Categories nobody rated are left out. */
export type StoreRatings = Partial<Record<CategoryName, RatingCounts>>;

/**
 * What a room on the store map says. Only "loved" rooms are colored in. The rest are grey, and
 * the words say why: "Mixed", "Low-rated" or "Not rated yet".
 */
export type RoomState = "loved" | "mixed" | "low-rated" | "not-rated";

/** One room on one store's map. */
export interface Room {
	/** The department this room stands for */
	department: DepartmentId;
	/** Loved when any category it answers for is loved by most people who rated it */
	state: RoomState;
	/** The categories most people love, in category order */
	lovedFor: CategoryName[];
	/** Every category it answers for that has at least one rating, in category order */
	rated: CategoryName[];
}

/**
 * One room of a store's map. With picked categories in this department, the room answers only for
 * those. Otherwise it answers for every category in the department.
 *
 * @example
 * 	roomFor({ "Baby clothes": { love: 6, fine: 1, skip: 1 } }, "kids", []);
 * 	// { department: "kids", state: "loved", lovedFor: ["Baby clothes"], rated: ["Baby clothes"] }
 */
export function roomFor(ratings: StoreRatings, department: DepartmentId, picked: readonly CategoryName[]): Room {
	const inDepartment = CATEGORIES.filter((c) => c.department === department).map((c) => c.name);
	const pickedHere = inDepartment.filter((name) => picked.includes(name));
	const answersFor = pickedHere.length > 0 ? pickedHere : inDepartment;

	const rated = answersFor.filter((name) => {
		const counts = ratings[name];
		return counts !== undefined && totalRatings(counts) > 0;
	});
	const lovedFor = rated.filter((name) => {
		const counts = ratings[name];
		return counts !== undefined && mostLoveIt(counts);
	});

	return { department, state: stateOf(ratings, rated, lovedFor), lovedFor, rated };
}

/**
 * The five rooms of a store's map, in map order.
 *
 * @example
 * 	storeMap(store.ratings, ["Baby clothes"]).map((room) => room.state);
 */
export function storeMap(ratings: StoreRatings, picked: readonly CategoryName[] = []): Room[] {
	return DEPARTMENTS.map((d) => roomFor(ratings, d.id, picked));
}

/** Why a room is grey: low-rated when most of all its ratings together are Skip it */
function stateOf(ratings: StoreRatings, rated: CategoryName[], lovedFor: CategoryName[]): RoomState {
	if (lovedFor.length > 0) return "loved";
	if (rated.length === 0) return "not-rated";
	const sum: RatingCounts = { love: 0, fine: 0, skip: 0 };
	for (const name of rated) {
		const counts = ratings[name];
		if (counts === undefined) continue;
		sum.love += counts.love;
		sum.fine += counts.fine;
		sum.skip += counts.skip;
	}
	return mostSkipIt(sum) ? "low-rated" : "mixed";
}

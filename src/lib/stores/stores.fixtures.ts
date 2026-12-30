import type { RatingCounts } from "@/lib/ratings/counts";
import type { StoreFacts } from "@/content/slots";
import type { StoreRatings } from "@/lib/storeMap/fill";

/** Test-only store, with what the store map and My stores order need */
interface SampleStore {
	name: string;
	open: boolean;
	minutesAway: number;
	ratings: StoreRatings;
	facts: StoreFacts;
}

/** Test-only rating counts: Love it, It's fine, Skip it */
const r = (love: number, fine: number, skip: number): RatingCounts => ({ love, fine, skip });

/**
 * Test-only stores, the six on the planning mockups' My stores phone. `open` is as shown there,
 * at 4:30 PM on a weekday.
 */
export const thirdShelf: SampleStore = {
	name: "Third Shelf",
	open: true,
	minutesAway: 8,
	facts: { rooms: "yes", cards: "yes", price: 1, restroom: "unknown" },
	ratings: {
		"Baby clothes": r(6, 1, 1),
		"Kids clothes": r(4, 1, 1),
		Toys: r(1, 2, 1),
		Furniture: r(4, 1, 0),
		"Home decor": r(1, 3, 1),
		Books: r(3, 1, 0),
		"Women's clothes": r(1, 2, 0),
	},
};

export const cornerCloset: SampleStore = {
	name: "Corner Closet",
	open: true,
	minutesAway: 6,
	facts: { rooms: "unknown", cards: "yes", price: 0, restroom: "unknown" },
	ratings: {},
};

export const savers: SampleStore = {
	name: "Savers",
	open: true,
	minutesAway: 14,
	facts: { rooms: "yes", cards: "yes", price: 2, restroom: "yes" },
	ratings: {
		"Baby clothes": r(9, 2, 1),
		"Kids clothes": r(8, 2, 1),
		"Women's clothes": r(10, 2, 1),
		Shoes: r(3, 4, 2),
		Kitchen: r(6, 1, 1),
		"Home decor": r(7, 1, 1),
		Books: r(2, 3, 2),
		Furniture: r(1, 1, 5),
		"Sports and outdoor": r(3, 1, 0),
	},
};

export const giveBackBarn: SampleStore = {
	name: "The Give Back Barn",
	open: true,
	minutesAway: 21,
	facts: { rooms: "no", cards: "yes", price: 1, restroom: "no" },
	ratings: {
		Furniture: r(7, 1, 0),
		"Home decor": r(5, 1, 0),
		Kitchen: r(4, 1, 0),
		"Baby gear": r(1, 1, 1),
		"Kids clothes": r(0, 1, 3),
	},
};

export const mapleStreet: SampleStore = {
	name: "Maple Street Thrift",
	open: true,
	minutesAway: 4,
	facts: { rooms: "yes", cards: "no", price: 1, restroom: "unknown" },
	ratings: { "Women's clothes": r(3, 1, 0), Coats: r(2, 1, 0), "Baby clothes": r(1, 0, 0) },
};

export const secondLook: SampleStore = {
	name: "Second Look Goods",
	open: false,
	minutesAway: 11,
	facts: { rooms: "unknown", cards: "yes", price: 3, restroom: "yes" },
	ratings: {
		Books: r(5, 1, 0),
		"Movies and music": r(4, 1, 0),
		Vintage: r(1, 2, 1),
		"Kids clothes": r(0, 1, 3),
		"Home decor": r(0, 1, 2),
	},
};

/** All six, in the order the mockup lists them */
export const sampleStores = [thirdShelf, cornerCloset, savers, giveBackBarn, mapleStreet, secondLook];

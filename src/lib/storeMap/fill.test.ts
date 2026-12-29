import { describe, expect, test } from "vitest";
import { CATEGORIES } from "@/content/categories";
import { DEPARTMENTS } from "@/content/departments";
import {
	cornerCloset,
	giveBackBarn,
	mapleStreet,
	sampleStores,
	savers,
	secondLook,
	thirdShelf,
} from "@/lib/stores/stores.fixtures";
import { roomFor, storeMap, type RoomState } from "./fill";

/** Room states in map order: Clothes, Kids, Home, Books, Furniture */
const states = (rooms: ReturnType<typeof storeMap>): RoomState[] => rooms.map((room) => room.state);

describe("storeMap with nothing picked", () => {
	// Worked out by hand from each store's counts and the rule "more than half picked Love it"
	test.each([
		["Third Shelf", thirdShelf, ["mixed", "loved", "mixed", "loved", "loved"]],
		["Corner Closet", cornerCloset, ["not-rated", "not-rated", "not-rated", "not-rated", "not-rated"]],
		["Savers", savers, ["loved", "loved", "loved", "mixed", "loved"]],
		["The Give Back Barn", giveBackBarn, ["not-rated", "low-rated", "loved", "not-rated", "loved"]],
		["Maple Street Thrift", mapleStreet, ["loved", "loved", "not-rated", "not-rated", "not-rated"]],
		["Second Look Goods", secondLook, ["mixed", "low-rated", "low-rated", "loved", "not-rated"]],
	] as const)("%s", (_name, store, expected) => {
		expect(states(storeMap(store.ratings))).toEqual(expected);
	});

	test("a loved room names every loved category in it, in category order", () => {
		const rooms = storeMap(savers.ratings);
		expect(rooms.map((room) => room.lovedFor)).toEqual([
			["Women's clothes"],
			["Baby clothes", "Kids clothes"],
			["Kitchen", "Home decor"],
			[],
			["Sports and outdoor"],
		]);
	});

	test("a room lists the rated categories it answered for, even ones that aren't loved", () => {
		expect(roomFor(giveBackBarn.ratings, "kids", []).rated).toEqual(["Kids clothes", "Baby gear"]);
	});

	test("every sample store has five rooms in map order, and only rooms with a loved category are loved", () => {
		for (const store of sampleStores) {
			const rooms = storeMap(store.ratings);
			expect(rooms.map((room) => room.department)).toEqual(DEPARTMENTS.map((d) => d.id));
			for (const room of rooms) {
				const loved = CATEGORIES.filter((c) => c.department === room.department).some(({ name }) => {
					const counts = store.ratings[name];
					return counts !== undefined && counts.love * 2 > counts.love + counts.fine + counts.skip;
				});
				expect(room.state === "loved").toBe(loved);
			}
		}
	});
});

describe("storeMap with picked categories", () => {
	test("a room answers only for the picked categories in its department", () => {
		// Third Shelf's Kids room is loved for baby clothes, but Toys alone is 1 love, 2 fine, 1 skip
		const kids = roomFor(thirdShelf.ratings, "kids", ["Toys"]);
		expect(kids.state).toBe("mixed");
		expect(kids.lovedFor).toEqual([]);
		expect(kids.rated).toEqual(["Toys"]);
	});

	test("a picked category the store has no ratings for leaves the room not rated", () => {
		expect(roomFor(savers.ratings, "clothes", ["Maternity"]).state).toBe("not-rated");
	});

	test("rooms without a pick in their department still answer for all their categories", () => {
		expect(states(storeMap(thirdShelf.ratings, ["Toys"]))).toEqual(["mixed", "mixed", "mixed", "loved", "loved"]);
	});

	test("a loved room names only the picked categories", () => {
		expect(roomFor(mapleStreet.ratings, "clothes", ["Women's clothes"]).lovedFor).toEqual(["Women's clothes"]);
	});
});

describe("why a room is grey", () => {
	test("low-rated when most of the room's ratings together are Skip it", () => {
		// Kids clothes 0, 1, 3 and Baby gear 1, 1, 1: 4 of 7 picked Skip it
		expect(roomFor(giveBackBarn.ratings, "kids", []).state).toBe("low-rated");
	});

	test("mixed when ratings exist but neither Love it nor Skip it is most", () => {
		expect(roomFor({ Books: { love: 2, fine: 3, skip: 2 } }, "books", []).state).toBe("mixed");
	});

	test("exactly half Love it is mixed, not loved", () => {
		expect(roomFor({ Toys: { love: 2, fine: 2, skip: 0 } }, "kids", []).state).toBe("mixed");
	});

	test("a category with all-zero counts doesn't count as rated", () => {
		const room = roomFor({ Toys: { love: 0, fine: 0, skip: 0 } }, "kids", []);
		expect(room.state).toBe("not-rated");
		expect(room.rated).toEqual([]);
	});
});

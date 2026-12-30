import { describe, expect, test } from "vitest";
import { CATEGORIES } from "@/content/categories";
import { lovedPickCount, orderStores, type OrderableStore } from "./order";
import {
	cornerCloset,
	giveBackBarn,
	mapleStreet,
	sampleStores,
	savers,
	secondLook,
	thirdShelf,
} from "./stores.fixtures";

const names = (stores: OrderableStore[]) => stores.map((s) => s.name);

describe("orderStores", () => {
	test("with nothing picked, open stores come first, closest first", () => {
		expect(names(orderStores(sampleStores, []))).toEqual([
			"Maple Street Thrift", // 4 min
			"Corner Closet", // 6 min
			"Third Shelf", // 8 min
			"Savers", // 14 min
			"The Give Back Barn", // 21 min
			"Second Look Goods", // closed
		]);
	});

	test("stores loved for the pick come before closer stores that aren't", () => {
		// Baby clothes is loved at Maple Street (1 of 1), Third Shelf (6 of 8) and Savers (9 of 12)
		expect(names(orderStores(sampleStores, ["Baby clothes"]))).toEqual([
			"Maple Street Thrift",
			"Third Shelf",
			"Savers",
			"Corner Closet",
			"The Give Back Barn",
			"Second Look Goods",
		]);
	});

	test("a closed store stays after every open one, however many picks it's loved for", () => {
		// Second Look is loved for both, Third Shelf for Books only, Savers for neither
		const order = names(orderStores(sampleStores, ["Books", "Movies and music"]));
		expect(order[0]).toBe("Third Shelf");
		expect(order.at(-1)).toBe("Second Look Goods");
	});

	test("more loved picks beat fewer", () => {
		// Savers is loved for all three, Third Shelf for two, Maple Street for one
		const order = names(
			orderStores([mapleStreet, thirdShelf, savers], ["Baby clothes", "Kids clothes", "Kitchen"]),
		);
		expect(order).toEqual(["Savers", "Third Shelf", "Maple Street Thrift"]);
	});

	test("the name breaks a tie in everything else", () => {
		const twin = (name: string): OrderableStore => ({ name, open: true, minutesAway: 5, ratings: {} });
		expect(names(orderStores([twin("Savers"), twin("Ditto"), twin("Blessings Abound")], []))).toEqual([
			"Blessings Abound",
			"Ditto",
			"Savers",
		]);
	});

	test("leaves the input array as it was", () => {
		const input = [secondLook, giveBackBarn, cornerCloset];
		orderStores(input, []);
		expect(input).toEqual([secondLook, giveBackBarn, cornerCloset]);
	});

	test("for every single pick, each sample store sorts by open, then loved picks, then distance", () => {
		const lovedFor = (store: OrderableStore, name: (typeof CATEGORIES)[number]["name"]) => {
			const counts = store.ratings[name];
			return counts !== undefined && counts.love * 2 > counts.love + counts.fine + counts.skip ? 1 : 0;
		};
		/** True when key a sorts at or before key b, comparing one place at a time */
		const atOrBefore = (a: number[], b: number[]) => {
			for (let k = 0; k < a.length; k++) {
				if ((a[k] ?? 0) !== (b[k] ?? 0)) return (a[k] ?? 0) < (b[k] ?? 0);
			}
			return true;
		};
		for (const { name: pick } of CATEGORIES) {
			const keys = orderStores(sampleStores, [pick]).map((s) => [
				s.open ? 0 : 1,
				1 - lovedFor(s, pick),
				s.minutesAway,
			]);
			expect(keys).toHaveLength(sampleStores.length);
			keys.slice(1).forEach((key, i) => expect(atOrBefore(keys[i] ?? [], key)).toBe(true));
		}
	});
});

describe("lovedPickCount", () => {
	test("counts the picks most people love, and ignores picks nobody rated", () => {
		expect(lovedPickCount(thirdShelf.ratings, ["Baby clothes", "Toys", "Books", "Maternity"])).toBe(2);
		expect(lovedPickCount(cornerCloset.ratings, ["Baby clothes"])).toBe(0);
	});
});

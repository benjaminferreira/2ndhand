import { describe, expect, test } from "vitest";
import { storeMap } from "@/lib/storeMap/fill";
import { cardLines, describeBasics, describeStoreMap } from "./describe";
import { cornerCloset, giveBackBarn, mapleStreet, sampleStores, savers, thirdShelf } from "./stores.fixtures";

describe("cardLines", () => {
	test("one line per pick with the Love it count out of everyone who rated", () => {
		// Third Shelf: Baby clothes 6, 1, 1 and Books 3, 1, 0
		expect(cardLines(thirdShelf.ratings, ["Baby clothes", "Books"])).toEqual([
			{ department: "kids", text: "Baby clothes: 6 of 8 love it." },
			{ department: "books", text: "Books: 3 of 4 love it." },
		]);
	});

	test("lines follow category order, not the order she tapped", () => {
		const lines = cardLines(savers.ratings, ["Kitchen", "Women's clothes", "Toys"]);
		expect(lines.map((line) => line.text)).toEqual([
			"Women's clothes: 10 of 13 love it.",
			"Toys: no ratings yet.",
			"Kitchen: 6 of 8 love it.",
		]);
	});

	test("a pick the store has no ratings for still gets a line", () => {
		expect(cardLines(cornerCloset.ratings, ["Baby clothes"])).toEqual([
			{ department: "kids", text: "Baby clothes: no ratings yet." },
		]);
	});

	test("with no picks, a store nobody rated says so once", () => {
		expect(cardLines(cornerCloset.ratings, [])).toEqual([{ department: null, text: "No ratings yet." }]);
	});

	test("with no picks, a rated store gets no words, because its map says it", () => {
		for (const store of sampleStores.filter((s) => s !== cornerCloset)) {
			expect(cardLines(store.ratings, [])).toEqual([]);
		}
	});
});

describe("describeStoreMap", () => {
	test("names the loved departments in map order", () => {
		expect(describeStoreMap("Maple Street Thrift", storeMap(mapleStreet.ratings))).toBe(
			"Store map for Maple Street Thrift. Loved: Clothes, Kids.",
		);
		expect(describeStoreMap("Savers", storeMap(savers.ratings))).toBe(
			"Store map for Savers. Loved: Clothes, Kids, Home, Furniture and big items.",
		);
	});

	test("says so when nothing is loved", () => {
		expect(describeStoreMap("Corner Closet", storeMap(cornerCloset.ratings))).toBe(
			"Store map for Corner Closet. Nothing loved yet.",
		);
	});

	test("follows the picks, the same as the map", () => {
		// Third Shelf's Kids room is mixed when only Toys is picked
		expect(describeStoreMap("Third Shelf", storeMap(thirdShelf.ratings, ["Toys"]))).toBe(
			"Store map for Third Shelf. Loved: Books and media, Furniture and big items.",
		);
	});
});

describe("describeBasics", () => {
	test("says all four basics in card order", () => {
		expect(describeBasics("Savers", savers.facts)).toBe(
			"Store basics for Savers: changing rooms yes, takes cards yes, price medium, restrooms yes.",
		);
	});

	test("says not known yet for unknown answers and an unknown price", () => {
		expect(describeBasics("Corner Closet", cornerCloset.facts)).toBe(
			"Store basics for Corner Closet: changing rooms not known yet, takes cards yes, price not known yet, restrooms not known yet.",
		);
	});

	test("says no for a no", () => {
		expect(describeBasics("The Give Back Barn", giveBackBarn.facts)).toBe(
			"Store basics for The Give Back Barn: changing rooms no, takes cards yes, price low, restrooms no.",
		);
	});
});

import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { storeMap } from "@/lib/storeMap/fill";
import { cornerCloset, sampleStores, thirdShelf } from "@/lib/stores/stores.fixtures";
import StoreMap from "./StoreMap";

const roomsOf = (container: HTMLElement) => Array.from(container.querySelectorAll("rect[data-room]"));

describe("StoreMap", () => {
	test("draws the five rooms in map order", () => {
		const { container } = render(<StoreMap rooms={storeMap(thirdShelf.ratings)} />);
		expect(roomsOf(container).map((rect) => rect.getAttribute("data-room"))).toEqual([
			"clothes",
			"kids",
			"home",
			"books",
			"furniture",
		]);
	});

	test("colors only loved rooms, each in its department's color", () => {
		// Third Shelf: Clothes mixed, Kids loved, Home mixed, Books loved, Furniture loved
		const { container } = render(<StoreMap rooms={storeMap(thirdShelf.ratings)} />);
		expect(roomsOf(container).map((rect) => rect.getAttribute("class")?.split(" ")[0])).toEqual([
			"fill-room-off",
			"fill-dept-kids",
			"fill-room-off",
			"fill-dept-books",
			"fill-dept-furniture",
		]);
	});

	test("every sample store's map colors exactly its loved rooms", () => {
		for (const store of sampleStores) {
			const rooms = storeMap(store.ratings);
			const { container, unmount } = render(<StoreMap rooms={rooms} />);
			const colored = roomsOf(container).filter((rect) => !rect.classList.contains("fill-room-off"));
			expect(colored.map((rect) => rect.getAttribute("data-room"))).toEqual(
				rooms.filter((r) => r.state === "loved").map((r) => r.department),
			);
			unmount();
		}
	});

	test("an unrated store's map is all grey", () => {
		const { container } = render(<StoreMap rooms={storeMap(cornerCloset.ratings)} />);
		expect(roomsOf(container).every((rect) => rect.classList.contains("fill-room-off"))).toBe(true);
	});

	test("the card map has no room names, and the sheet map does", () => {
		const { container, rerender } = render(<StoreMap rooms={storeMap(thirdShelf.ratings)} />);
		expect(container.querySelectorAll("text")).toHaveLength(0);
		rerender(<StoreMap rooms={storeMap(thirdShelf.ratings)} size="sheet" />);
		expect(Array.from(container.querySelectorAll("text")).map((t) => t.textContent)).toEqual([
			"Clothes",
			"Kids",
			"Home",
			"Books",
			"Furniture",
		]);
	});

	test("is hidden from screen readers, because the button around it carries the words", () => {
		render(<StoreMap rooms={storeMap(thirdShelf.ratings)} size="sheet" />);
		expect(screen.queryByText("Clothes")).toBeInTheDocument();
		expect(screen.queryByRole("img")).not.toBeInTheDocument();
		expect(document.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
	});
});

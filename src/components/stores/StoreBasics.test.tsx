import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { cornerCloset, giveBackBarn, sampleStores, savers, thirdShelf } from "@/lib/stores/stores.fixtures";
import StoreBasics from "./StoreBasics";

const slots = (container: HTMLElement) => Array.from(container.querySelectorAll("[data-slot]"));

describe("StoreBasics", () => {
	test("shows the four basics in card order", () => {
		const { container } = render(<StoreBasics storeName="Savers" facts={savers.facts} />);
		expect(slots(container).map((s) => s.getAttribute("data-slot"))).toEqual([
			"rooms",
			"cards",
			"price",
			"restroom",
		]);
	});

	test("each slot shows its answer: yes, no, or a question mark for unknown", () => {
		// The Give Back Barn: no changing rooms, takes cards, $, no restrooms
		const { container } = render(<StoreBasics storeName="The Give Back Barn" facts={giveBackBarn.facts} />);
		expect(slots(container).map((s) => s.getAttribute("data-answer"))).toEqual(["no", "yes", "yes", "no"]);
		expect(container.textContent).not.toContain("?");
	});

	test("price shows one to three dollar signs", () => {
		const prices = sampleStores.map((store) => {
			const { container, unmount } = render(<StoreBasics storeName={store.name} facts={store.facts} />);
			const text = container.querySelector('[data-slot="price"]')?.textContent;
			unmount();
			return text;
		});
		// Third Shelf $, Corner Closet unknown, Savers $$, Give Back Barn $, Maple Street $, Second Look $$$
		expect(prices).toEqual(["$", "$?", "$$", "$", "$", "$$$"]);
	});

	test("unknown answers get a question mark, and known ones don't", () => {
		// Corner Closet only knows that it takes cards
		const { container } = render(<StoreBasics storeName="Corner Closet" facts={cornerCloset.facts} />);
		expect(slots(container).map((s) => s.textContent?.includes("?"))).toEqual([true, false, true, true]);
	});

	test("screen readers hear one sentence instead of the shapes", () => {
		render(<StoreBasics storeName="Third Shelf" facts={thirdShelf.facts} />);
		expect(
			screen.getByText(
				"Store basics for Third Shelf: changing rooms yes, takes cards yes, price low, restrooms not known yet.",
			),
		).toBeInTheDocument();
		expect(document.querySelector("[data-slot]")?.parentElement).toHaveAttribute("aria-hidden", "true");
	});
});

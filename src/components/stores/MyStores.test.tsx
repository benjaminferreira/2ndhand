import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { DEFAULT_PINNED } from "@/content/pinned";
import { SAMPLE_STORES } from "@/content/sampleStores";
import MyStores from "./MyStores";

beforeEach(() => {
	vi.useFakeTimers({ toFake: ["Date"] });
	// Wednesday 4:30 PM in Chicago, when all three sample stores are open
	vi.setSystemTime(new Date("2026-12-30T22:30:00Z"));
});

afterEach(() => {
	vi.useRealTimers();
});

const storeNames = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

test("picking a category reorders the stores and says filters are on", async () => {
	render(<MyStores stores={SAMPLE_STORES} pinned={DEFAULT_PINNED} />);
	await screen.findAllByText(/^Until /);
	expect(screen.getByText("No filters. Showing closest stores first.")).toBeInTheDocument();
	expect(storeNames()).toEqual(["Blessings Abound", "Ditto Overland Park", "Savers"]);

	// Kids clothes: Blessings Abound 4 of 7, Savers 8 of 11, Ditto has none
	await userEvent.click(screen.getByRole("button", { name: "Kids clothes" }));
	expect(screen.getByText("Filters applied. Showing matching stores first.")).toBeInTheDocument();
	expect(storeNames()).toEqual(["Blessings Abound", "Savers", "Ditto Overland Park"]);
	expect(screen.getByText("Kids clothes: 4 of 7 love it.")).toBeInTheDocument();
	expect(screen.getByText("Kids clothes: no ratings yet.")).toBeInTheDocument();
});

test("the map follows the pick", async () => {
	render(<MyStores stores={SAMPLE_STORES} pinned={DEFAULT_PINNED} />);
	await screen.findAllByText(/^Until /);
	const blessings = () => screen.getByRole("article", { name: "Blessings Abound" });
	expect(within(blessings()).getByText("Store map for Blessings Abound. Loved: Kids, Home.")).toBeInTheDocument();

	// Toys alone is 2 love, 2 fine, 1 skip there, so the Kids room goes grey
	await userEvent.click(screen.getByRole("button", { name: "Toys" }));
	expect(within(blessings()).getByText("Store map for Blessings Abound. Loved: Home.")).toBeInTheDocument();
});

test("tapping a picked category again unpicks it", async () => {
	render(<MyStores stores={SAMPLE_STORES} pinned={DEFAULT_PINNED} />);
	await screen.findAllByText(/^Until /);
	const books = screen.getByRole("button", { name: "Books" });
	await userEvent.click(books);
	expect(books).toHaveAttribute("aria-pressed", "true");
	await userEvent.click(books);
	expect(books).toHaveAttribute("aria-pressed", "false");
	expect(screen.getByText("No filters. Showing closest stores first.")).toBeInTheDocument();
});

import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import HomePage from "./page";

beforeEach(() => {
	vi.useFakeTimers({ toFake: ["Date"] });
	// Wednesday 4:30 PM in Chicago, when all three sample stores are open
	vi.setSystemTime(new Date("2026-12-30T22:30:00Z"));
});

afterEach(() => {
	vi.useRealTimers();
});

test("the home page is My stores, listing the sample stores closest first", async () => {
	render(<HomePage />);
	expect(screen.getByRole("heading", { level: 1, name: "My stores" })).toBeInTheDocument();
	expect(await screen.findAllByText(/^Until /)).toHaveLength(3);
	expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
		"Blessings Abound",
		"Ditto Overland Park",
		"Savers",
	]);
});

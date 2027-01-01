import { render, screen } from "@testing-library/react";
import { Suspense } from "react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { SAMPLE_STORES } from "@/content/sampleStores";
import type { Store } from "@/lib/stores/types";
import MyStoresList from "./MyStoresList";
import StoreCard from "./StoreCard";
import StoreListFallback from "./StoreListFallback";

// Times in Chicago. Blessings Abound: closed Sunday, else 9 to 6. Ditto: Sunday 12 to 6, else 10 to 6.
// Savers: Sunday 10 to 7, else 9 to 8. Drive times: 7, 12 and 15 minutes
const WEDNESDAY_4_30_PM = new Date("2026-12-30T22:30:00Z");
const SUNDAY_11_AM = new Date("2026-12-27T17:00:00Z");

const at = (time: Date) => {
	vi.useFakeTimers({ toFake: ["Date"] });
	vi.setSystemTime(time);
};

afterEach(() => {
	vi.useRealTimers();
});

/** A sample store by id, failing the test if it's missing */
const sample = (id: string): Store => {
	const store = SAMPLE_STORES.find((s) => s.id === id);
	if (!store) throw new Error(`No sample store ${id}`);
	return store;
};

const storeNames = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

async function renderList(picked: Parameters<typeof MyStoresList>[0]["picked"]) {
	render(
		<Suspense fallback={null}>
			<MyStoresList stores={SAMPLE_STORES} picked={picked} />
		</Suspense>,
	);
	await screen.findAllByRole("heading", { level: 3 });
}

describe("MyStoresList", () => {
	test("on a Sunday morning, the one open store comes before closer closed ones", async () => {
		at(SUNDAY_11_AM);
		await renderList([]);
		expect(storeNames()).toEqual(["Savers", "Blessings Abound", "Ditto Overland Park"]);
		expect(screen.getAllByText(/^Until /).map((b) => b.textContent)).toEqual(["Until 7 PM"]);
	});

	test("with a pick, stores loved for it come before closer stores that aren't", async () => {
		// Women's clothes: Ditto 6 of 7, Savers 10 of 13, Blessings Abound 1 of 5
		at(WEDNESDAY_4_30_PM);
		await renderList(["Women's clothes"]);
		expect(storeNames()).toEqual(["Ditto Overland Park", "Savers", "Blessings Abound"]);
	});

	test("a store with no hours entered sorts with the closed stores, not the open ones", async () => {
		at(WEDNESDAY_4_30_PM);
		const noHours: Store = {
			...sample("blessings-abound"),
			id: "no-hours",
			name: "Corner Closet",
			minutesAway: 1,
			hours: null,
		};
		render(
			<Suspense fallback={null}>
				<MyStoresList stores={[noHours, sample("savers-overland-park")]} picked={[]} />
			</Suspense>,
		);
		await screen.findAllByRole("heading", { level: 3 });
		expect(storeNames()).toEqual(["Savers", "Corner Closet"]);
	});

	test("says so when there are no stores", async () => {
		at(WEDNESDAY_4_30_PM);
		render(
			<Suspense fallback={null}>
				<MyStoresList stores={[]} picked={[]} />
			</Suspense>,
		);
		expect(await screen.findByText("No stores yet.")).toBeInTheDocument();
	});
});

describe("StoreListFallback", () => {
	test("shows the stores closest first, before the time is known", () => {
		render(<StoreListFallback stores={[...SAMPLE_STORES].reverse()} picked={[]} />);
		expect(storeNames()).toEqual(["Blessings Abound", "Ditto Overland Park", "Savers"]);
	});
});

describe("StoreCard", () => {
	test("shows the name, distance, hours, basics and map in words", async () => {
		at(WEDNESDAY_4_30_PM);
		const savers = sample("savers-overland-park");
		render(<StoreCard store={savers} picked={[]} />);
		expect(screen.getByRole("heading", { level: 3, name: "Savers" })).toBeInTheDocument();
		expect(screen.getByText("15 min away")).toBeInTheDocument();
		expect(await screen.findByText("Until 8 PM")).toBeInTheDocument();
		expect(screen.getByText("Closes in 3 hr 30 min.")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Store basics for Savers: changing rooms yes, takes cards yes, price medium, restrooms yes.",
			),
		).toBeInTheDocument();
		expect(
			screen.getByText("Store map for Savers. Loved: Clothes, Kids, Home, Furniture and big items."),
		).toBeInTheDocument();
	});

	test("a picked category gets a line with its count", () => {
		const savers = sample("savers-overland-park");
		render(<StoreCard store={savers} picked={["Baby clothes"]} />);
		expect(screen.getByText("Baby clothes: 9 of 12 love it.")).toBeInTheDocument();
	});

	test("the map follows the picks", () => {
		// Savers' Furniture room is loved for sports, but Furniture alone is 1 love, 1 fine, 5 skip
		render(<StoreCard store={sample("savers-overland-park")} picked={["Furniture"]} />);
		expect(screen.getByText("Store map for Savers. Loved: Clothes, Kids, Home.")).toBeInTheDocument();
	});

	test("a store nobody rated says no ratings yet", () => {
		const unrated: Store = { ...sample("blessings-abound"), ratings: {} };
		render(<StoreCard store={unrated} picked={[]} />);
		expect(screen.getByText("No ratings yet.")).toBeInTheDocument();
	});
});

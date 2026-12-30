import { render, screen } from "@testing-library/react";
import { Suspense } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { CHICAGO, giveBackBarnHours, hangerRowHours } from "@/lib/stores/hours.fixtures";
import HoursLine from "./HoursLine";
import OpenBadge from "./OpenBadge";

// Sunday 2:15 PM in Chicago. The Give Back Barn is open 12 PM to 4 PM, and Hanger Row is closed
const SUNDAY_2_15_PM = new Date("2026-10-25T19:15:00Z");

beforeEach(() => {
	vi.useFakeTimers({ toFake: ["Date"] });
	vi.setSystemTime(SUNDAY_2_15_PM);
});

afterEach(() => {
	vi.useRealTimers();
});

describe("OpenBadge", () => {
	test("shows when an open store closes", async () => {
		render(
			<Suspense fallback={null}>
				<OpenBadge hours={giveBackBarnHours} timeZone={CHICAGO} />
			</Suspense>,
		);
		expect(await screen.findByText("Until 4 PM")).toBeInTheDocument();
	});

	test("is left out for a closed store and for unknown hours", async () => {
		const { container } = render(
			<Suspense fallback={<span>waiting</span>}>
				<OpenBadge hours={hangerRowHours} timeZone={CHICAGO} />
				<OpenBadge hours={null} timeZone={CHICAGO} />
				<span>done</span>
			</Suspense>,
		);
		await screen.findByText("done");
		expect(container.textContent).toBe("done");
	});
});

describe("HoursLine", () => {
	test("says the time left for an open store", async () => {
		render(
			<Suspense fallback={null}>
				<HoursLine hours={giveBackBarnHours} timeZone={CHICAGO} />
			</Suspense>,
		);
		expect(await screen.findByText("Closes in 1 hr 45 min.")).toBeInTheDocument();
	});

	test("says when a closed store opens next", async () => {
		render(
			<Suspense fallback={null}>
				<HoursLine hours={hangerRowHours} timeZone={CHICAGO} />
			</Suspense>,
		);
		expect(await screen.findByText("Opens Monday 10 AM.")).toBeInTheDocument();
	});
});

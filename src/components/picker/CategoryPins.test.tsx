import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { DEFAULT_PINNED } from "@/content/pinned";
import CategoryPins from "./CategoryPins";

describe("CategoryPins", () => {
	test("shows her pinned categories under the question, in her order", () => {
		render(<CategoryPins pinned={DEFAULT_PINNED} picked={[]} onToggle={() => {}} />);
		expect(screen.getByRole("heading", { name: "What are you looking for?" })).toBeInTheDocument();
		expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual([
			"Baby clothes",
			"Kids clothes",
			"Home decor",
			"Books",
			"Toys",
		]);
	});

	test("each pin says whether it's picked", () => {
		render(<CategoryPins pinned={DEFAULT_PINNED} picked={["Books"]} onToggle={() => {}} />);
		expect(screen.getByRole("button", { name: "Books", pressed: true })).toBeInTheDocument();
		expect(screen.getAllByRole("button", { pressed: false })).toHaveLength(4);
	});

	test("tapping a pin passes its full category name", async () => {
		const onToggle = vi.fn();
		render(<CategoryPins pinned={["Women's clothes"]} picked={[]} onToggle={onToggle} />);
		await userEvent.click(screen.getByRole("button", { name: "Women's" }));
		expect(onToggle).toHaveBeenCalledWith("Women's clothes");
	});

	test("a pin takes its department's wash, and its full color when picked", () => {
		render(<CategoryPins pinned={["Toys", "Kitchen"]} picked={["Kitchen"]} onToggle={() => {}} />);
		expect(screen.getByRole("button", { name: "Toys" })).toHaveClass("bg-dept-kids-tint");
		expect(screen.getByRole("button", { name: "Kitchen" })).toHaveClass(
			"aria-pressed:bg-dept-home",
			"aria-pressed:lip-down",
		);
	});

	test("works from the keyboard", async () => {
		const onToggle = vi.fn();
		render(<CategoryPins pinned={DEFAULT_PINNED} picked={[]} onToggle={onToggle} />);
		await userEvent.tab();
		await userEvent.tab();
		await userEvent.keyboard(" ");
		expect(onToggle).toHaveBeenCalledWith("Kids clothes");
	});
});

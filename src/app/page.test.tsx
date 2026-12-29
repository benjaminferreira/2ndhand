import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import HomePage from "./page";

test("the home page is an empty My stores", () => {
	render(<HomePage />);
	expect(screen.getByRole("heading", { level: 1, name: "My stores" })).toBeInTheDocument();
	expect(screen.getByText("No stores yet.")).toBeInTheDocument();
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FormEvent } from "react";
import { expect, test, vi } from "vitest";
import Button from "./Button";

test("a button doesn't submit a form unless asked to", async () => {
	const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
	render(
		<form onSubmit={onSubmit}>
			<Button>Rate</Button>
			<Button type="submit">Save store</Button>
		</form>,
	);
	await userEvent.click(screen.getByRole("button", { name: "Rate" }));
	expect(onSubmit).not.toHaveBeenCalled();
	await userEvent.click(screen.getByRole("button", { name: "Save store" }));
	expect(onSubmit).toHaveBeenCalledTimes(1);
});

test("a button runs its click handler and passes other attributes through", async () => {
	const onClick = vi.fn();
	render(
		<Button onClick={onClick} aria-describedby="hint">
			Open in Maps
		</Button>,
	);
	const button = screen.getByRole("button", { name: "Open in Maps" });
	expect(button).toHaveAttribute("aria-describedby", "hint");
	await userEvent.click(button);
	expect(onClick).toHaveBeenCalledTimes(1);
});

test("a disabled button ignores clicks", async () => {
	const onClick = vi.fn();
	render(
		<Button onClick={onClick} disabled>
			Save store
		</Button>,
	);
	await userEvent.click(screen.getByRole("button", { name: "Save store" }));
	expect(onClick).not.toHaveBeenCalled();
});

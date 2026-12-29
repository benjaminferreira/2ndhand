import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { DEPARTMENTS } from "@/content/departments";
import DeptDot from "./DeptDot";

test("each department's dot uses that department's color token", () => {
	for (const { id } of DEPARTMENTS) {
		const { container, unmount } = render(<DeptDot department={id} />);
		expect(container.firstElementChild).toHaveClass(`bg-dept-${id}`);
		unmount();
	}
});

test("the dot is hidden from screen readers, because the words beside it name the department", () => {
	const { container } = render(<DeptDot department="kids" />);
	expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
});

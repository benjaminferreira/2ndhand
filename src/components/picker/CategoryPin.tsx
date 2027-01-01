import { CheckIcon } from "@phosphor-icons/react";
import { categoryOf, type CategoryName } from "@/content/categories";
import type { DepartmentId } from "@/content/departments";

interface CategoryPinProps {
	/** The category this pin picks */
	category: CategoryName;
	/** Whether it's picked */
	picked: boolean;
	/** Called when she taps it */
	onToggle: (category: CategoryName) => void;
}

const COLORS: Record<DepartmentId, { off: string; on: string }> = {
	clothes: { off: "bg-dept-clothes-tint", on: "aria-pressed:bg-dept-clothes" },
	kids: { off: "bg-dept-kids-tint", on: "aria-pressed:bg-dept-kids" },
	home: { off: "bg-dept-home-tint", on: "aria-pressed:bg-dept-home" },
	books: { off: "bg-dept-books-tint", on: "aria-pressed:bg-dept-books" },
	furniture: { off: "bg-dept-furniture-tint", on: "aria-pressed:bg-dept-furniture" },
};

/**
 * CategoryPin, one chunky button in the pinned grid on My stores. It's washed in its department's
 * color, fills with that color when picked, and stays sunk on its lip with a check on the corner.
 *
 * @example
 * 	<CategoryPin category="Toys" picked={false} onToggle={toggle} />
 */
export default function CategoryPin({ category, picked, onToggle }: CategoryPinProps) {
	const { short, department } = categoryOf(category);
	const { off, on } = COLORS[department];
	return (
		<button
			type="button"
			aria-pressed={picked}
			onClick={() => onToggle(category)}
			className={`relative lip flex min-h-13 items-center justify-center rounded-[14px] px-1.5 py-1 text-center font-head text-[0.82rem] leading-tight font-semibold [--lip-border:var(--border-pin)] aria-pressed:lip-down ${off} ${on}`}
		>
			{short}
			{picked && (
				<span
					className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-ink text-surface shadow-[0_0_0_2px_var(--color-screen)]"
					aria-hidden="true"
				>
					<CheckIcon size={12} weight="bold" />
				</span>
			)}
		</button>
	);
}

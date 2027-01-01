import type { CategoryName } from "@/content/categories";
import CategoryPin from "./CategoryPin";

interface CategoryPinsProps {
	/** Her pinned categories, in the order she pinned them */
	pinned: readonly CategoryName[];
	/** The ones picked right now */
	picked: readonly CategoryName[];
	/** Called with a category when she taps its pin */
	onToggle: (category: CategoryName) => void;
}

/**
 * CategoryPins, the "What are you looking for?" grid on My stores, three across. Picking a pin
 * changes what the store maps mean and puts stores loved for it first.
 *
 * @example
 * 	<CategoryPins pinned={DEFAULT_PINNED} picked={picked} onToggle={toggle} />
 */
export default function CategoryPins({ pinned, picked, onToggle }: CategoryPinsProps) {
	return (
		<section aria-labelledby="pins-heading">
			<h2 id="pins-heading" className="mb-3 text-lg">
				What are you looking for?
			</h2>
			<div className="grid grid-cols-3 gap-x-2 gap-y-3 pt-1">
				{pinned.map((category) => (
					<CategoryPin
						key={category}
						category={category}
						picked={picked.includes(category)}
						onToggle={onToggle}
					/>
				))}
			</div>
		</section>
	);
}

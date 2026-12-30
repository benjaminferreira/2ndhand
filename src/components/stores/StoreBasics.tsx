import { CoatHangerIcon, CreditCardIcon, ToiletIcon } from "@phosphor-icons/react/ssr";
import { SLOTS, type FactAnswer, type StoreFacts } from "@/content/slots";
import { describeBasics } from "@/lib/stores/describe";

interface StoreBasicsProps {
	/** The store's name, for the words a screen reader hears */
	storeName: string;
	/** The four basics */
	facts: StoreFacts;
}

/** Phosphor icons all share one component type */
type Icon = typeof CoatHangerIcon;

const ICONS: Record<Exclude<(typeof SLOTS)[number]["key"], "price">, Icon> = {
	rooms: CoatHangerIcon,
	cards: CreditCardIcon,
	restroom: ToiletIcon,
};

const SLOT_CLASSES: Record<FactAnswer, string> = {
	yes: "bg-surface-2",
	no: "bg-surface after:absolute after:inset-x-1.5 after:top-1/2 after:h-0.5 after:-translate-y-1/2 after:-rotate-35 after:rounded-full after:bg-ink",
	unknown: "bg-surface",
};

/** The "?" on a basic nobody has answered yet */
function Unknown() {
	return (
		<span className="absolute -top-1.5 -right-2 grid size-4 place-items-center rounded-full border-(length:--border-hair) border-ink bg-soft font-head text-[0.62rem] leading-none font-semibold">
			?
		</span>
	);
}

/**
 * StoreBasics, the row of four must-know facts on a store card: changing rooms, cards, price and
 * restrooms. Yes is a filled icon on a tint, no is crossed out, and unknown gets a "?". Screen
 * readers hear one sentence instead of the shapes.
 *
 * @example
 * 	<StoreBasics storeName="Savers" facts={store.facts} />
 */
export default function StoreBasics({ storeName, facts }: StoreBasicsProps) {
	return (
		<div>
			<span className="sr-only">{describeBasics(storeName, facts)}</span>
			<span className="flex gap-2.5" aria-hidden="true">
				{SLOTS.map((slot) => {
					const answer: FactAnswer =
						slot.key === "price" ? (facts.price > 0 ? "yes" : "unknown") : facts[slot.key];
					return (
						<span
							key={slot.key}
							data-slot={slot.key}
							data-answer={answer}
							className={`relative inline-flex h-8.5 min-w-8.5 items-center justify-center rounded-full border-(length:--border-hair) border-ink px-2 font-head text-[0.8rem] leading-none font-semibold ${SLOT_CLASSES[answer]}`}
						>
							{slot.key === "price" ? (
								"$".repeat(Math.max(facts.price, 1))
							) : (
								<SlotIcon icon={ICONS[slot.key]} filled={answer === "yes"} />
							)}
							{answer === "unknown" && <Unknown />}
						</span>
					);
				})}
			</span>
		</div>
	);
}

/** A basic's icon, filled when the answer is yes */
function SlotIcon({ icon: IconComponent, filled }: { icon: Icon; filled: boolean }) {
	return <IconComponent size={17} weight={filled ? "fill" : "bold"} />;
}

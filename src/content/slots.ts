/** An answer to a yes or no store basic. */
export type FactAnswer = "yes" | "no" | "unknown";

/** Price from $ to $$$. 0 means nobody has said yet. */
export type PriceLevel = 0 | 1 | 2 | 3;

/** The four store basics every store card shows. */
export interface StoreFacts {
	/** Whether it has changing rooms */
	rooms: FactAnswer;
	/** Whether it takes cards */
	cards: FactAnswer;
	/** How pricey it is */
	price: PriceLevel;
	/** Whether it has restrooms */
	restroom: FactAnswer;
}

/** The store basics in the order the card shows them. */
export const SLOTS = [
	{ key: "rooms", name: "Changing rooms" },
	{ key: "cards", name: "Takes cards" },
	{ key: "price", name: "Price" },
	{ key: "restroom", name: "Restrooms" },
] as const satisfies readonly { key: keyof StoreFacts; name: string }[];

/** Words for each price level, for screen readers and the basics sheet. */
export const PRICE_WORDS: Record<PriceLevel, string> = { 0: "not known yet", 1: "low", 2: "medium", 3: "high" };

/** Words for each yes or no answer. */
export const FACT_WORDS: Record<FactAnswer, string> = { yes: "yes", no: "no", unknown: "not known yet" };

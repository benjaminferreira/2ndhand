import type { RatingCounts } from "@/lib/ratings/counts";
import type { Store, TimeRange, WeekHours } from "@/lib/stores/types";

/** Love it, It's fine, Skip it */
const r = (love: number, fine: number, skip: number): RatingCounts => ({ love, fine, skip });

/** Opening and closing times in minutes after midnight */
const open = (opens: number, closes: number): TimeRange[] => [{ opens, closes }];

/** A week where Sunday has its own hours and Monday through Saturday share one */
const week = (sunday: TimeRange[], rest: TimeRange[]): WeekHours => ({
	0: sunday,
	1: rest,
	2: rest,
	3: rest,
	4: rest,
	5: rest,
	6: rest,
});

/**
 * Sample stores until real data exists: three real Overland Park stores from the old prototype,
 * with their real addresses and hours. Their ratings, basics and drive times are made up, so the
 * cards show what rated stores look like.
 */
export const SAMPLE_STORES: Store[] = [
	{
		id: "blessings-abound",
		name: "Blessings Abound",
		address: "10325 Metcalf Ave, Overland Park, KS 66212",
		minutesAway: 7,
		timeZone: "America/Chicago",
		hours: week([], open(540, 1080)),
		facts: { rooms: "yes", cards: "yes", price: 1, restroom: "unknown" },
		ratings: {
			"Baby clothes": r(5, 1, 0),
			"Kids clothes": r(4, 2, 1),
			Toys: r(2, 2, 1),
			Kitchen: r(4, 1, 0),
			"Home decor": r(3, 2, 0),
			Books: r(1, 2, 1),
			"Women's clothes": r(1, 3, 1),
		},
	},
	{
		id: "ditto-overland-park",
		name: "Ditto Overland Park",
		address: "7594 W 119th St, Overland Park, KS 66213",
		minutesAway: 12,
		timeZone: "America/Chicago",
		hours: week(open(720, 1080), open(600, 1080)),
		facts: { rooms: "yes", cards: "yes", price: 3, restroom: "no" },
		ratings: {
			"Women's clothes": r(6, 1, 0),
			"Name brands": r(5, 1, 0),
			Shoes: r(3, 1, 1),
			"Jewelry and accessories": r(2, 2, 0),
			"Purses and bags": r(3, 0, 1),
		},
	},
	{
		id: "savers-overland-park",
		name: "Savers",
		address: "5441 W 95th St, Overland Park, KS 66207",
		minutesAway: 15,
		timeZone: "America/Chicago",
		hours: week(open(600, 1140), open(540, 1200)),
		facts: { rooms: "yes", cards: "yes", price: 2, restroom: "yes" },
		ratings: {
			"Baby clothes": r(9, 2, 1),
			"Kids clothes": r(8, 2, 1),
			"Women's clothes": r(10, 2, 1),
			Shoes: r(3, 4, 2),
			Kitchen: r(6, 1, 1),
			"Home decor": r(7, 1, 1),
			Books: r(2, 3, 2),
			Furniture: r(1, 1, 5),
			"Sports and outdoor": r(3, 1, 0),
		},
	},
];

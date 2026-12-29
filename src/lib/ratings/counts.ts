/** How many people picked each answer for one category at one store. */
export interface RatingCounts {
	/** People who picked Love it */
	love: number;
	/** People who picked It's fine */
	fine: number;
	/** People who picked Skip it */
	skip: number;
}

/**
 * The number of people who rated, across all three answers.
 *
 * @example
 * 	totalRatings({ love: 6, fine: 1, skip: 1 }); // 8
 */
export function totalRatings(counts: RatingCounts): number {
	return counts.love + counts.fine + counts.skip;
}

/**
 * True when more than half of the people who rated picked Love it. A single Love it counts.
 *
 * @example
 * 	mostLoveIt({ love: 1, fine: 0, skip: 0 }); // true
 * 	mostLoveIt({ love: 2, fine: 2, skip: 0 }); // false, half isn't most
 */
export function mostLoveIt(counts: RatingCounts): boolean {
	return counts.love * 2 > totalRatings(counts);
}

/**
 * True when more than half of the people who rated picked Skip it.
 *
 * @example
 * 	mostSkipIt({ love: 0, fine: 1, skip: 3 }); // true
 */
export function mostSkipIt(counts: RatingCounts): boolean {
	return counts.skip * 2 > totalRatings(counts);
}

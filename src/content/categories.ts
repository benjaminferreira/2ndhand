import type { DepartmentId } from "./departments";

/**
 * The 24 public categories, grouped by department in store map order. `short` is the label on
 * small buttons.
 */
export const CATEGORIES = [
	{ name: "Women's clothes", short: "Women's", department: "clothes" },
	{ name: "Men's clothes", short: "Men's", department: "clothes" },
	{ name: "Maternity", short: "Maternity", department: "clothes" },
	{ name: "Shoes", short: "Shoes", department: "clothes" },
	{ name: "Coats", short: "Coats", department: "clothes" },
	{ name: "Name brands", short: "Brands", department: "clothes" },
	{ name: "Vintage", short: "Vintage", department: "clothes" },
	{ name: "Jewelry and accessories", short: "Jewelry", department: "clothes" },
	{ name: "Purses and bags", short: "Purses", department: "clothes" },
	{ name: "Baby clothes", short: "Baby clothes", department: "kids" },
	{ name: "Kids clothes", short: "Kids clothes", department: "kids" },
	{ name: "Baby gear", short: "Baby gear", department: "kids" },
	{ name: "Toys", short: "Toys", department: "kids" },
	{ name: "Games and puzzles", short: "Games", department: "kids" },
	{ name: "Kitchen", short: "Kitchen", department: "home" },
	{ name: "Home decor", short: "Home decor", department: "home" },
	{ name: "Bedding and linens", short: "Bedding", department: "home" },
	{ name: "Holiday and seasonal", short: "Holiday", department: "home" },
	{ name: "Crafts", short: "Crafts", department: "home" },
	{ name: "Books", short: "Books", department: "books" },
	{ name: "Movies and music", short: "Movies, music", department: "books" },
	{ name: "Electronics", short: "Electronics", department: "books" },
	{ name: "Furniture", short: "Furniture", department: "furniture" },
	{ name: "Sports and outdoor", short: "Sports", department: "furniture" },
] as const satisfies readonly { name: string; short: string; department: DepartmentId }[];

export type Category = (typeof CATEGORIES)[number];
export type CategoryName = Category["name"];

/**
 * A category's entry, by name. Every CategoryName has one, so a miss is a bug.
 *
 * @example
 * 	categoryOf("Toys").department; // "kids"
 */
export function categoryOf(name: CategoryName): Category {
	const category = CATEGORIES.find((c) => c.name === name);
	if (!category) throw new Error(`Unknown category: ${name}`);
	return category;
}

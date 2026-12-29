/**
 * The five departments, in store map order. Each one is a room on the store map and has its own
 * color token, `--color-dept-<id>`.
 */
export const DEPARTMENTS = [
	{ id: "clothes", name: "Clothes", short: "Clothes" },
	{ id: "kids", name: "Kids", short: "Kids" },
	{ id: "home", name: "Home", short: "Home" },
	{ id: "books", name: "Books and media", short: "Books" },
	{ id: "furniture", name: "Furniture and big items", short: "Furniture" },
] as const;

export type Department = (typeof DEPARTMENTS)[number];
export type DepartmentId = Department["id"];

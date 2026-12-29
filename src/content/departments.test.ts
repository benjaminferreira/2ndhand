import { expect, test } from "vitest";
import { DEPARTMENTS } from "./departments";

test("the departments are the five store map rooms, in map order", () => {
	expect(DEPARTMENTS.map((d) => d.id)).toEqual(["clothes", "kids", "home", "books", "furniture"]);
});

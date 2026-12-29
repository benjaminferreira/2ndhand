import type { DepartmentId } from "@/content/departments";

interface DeptDotProps {
	/** The department whose color the dot shows. */
	department: DepartmentId;
}

const DOT_CLASSES: Record<DepartmentId, string> = {
	clothes: "bg-dept-clothes",
	kids: "bg-dept-kids",
	home: "bg-dept-home",
	books: "bg-dept-books",
	furniture: "bg-dept-furniture",
};

/**
 * DeptDot, a department's color dot, the size of a round price sticker. The words next to it name
 * the department, so the dot itself is hidden from screen readers.
 */
export default function DeptDot({ department }: DeptDotProps) {
	return (
		<span
			className={`inline-block size-4.5 shrink-0 rounded-full shadow-dot ${DOT_CLASSES[department]}`}
			aria-hidden="true"
		/>
	);
}

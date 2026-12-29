import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	/** Primary is the screen's main action, with the lip. Secondary is a flat filled button. */
	variant?: ButtonVariant;
	/** Stretches the button to the width of its container. */
	block?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
	primary: "lip bg-primary text-on-primary",
	secondary: "border-(length:--border-control) border-ink bg-secondary text-ink",
};

/**
 * Button for actions on a screen. The primary one has the pressable lip.
 *
 * @example
 * 	<Button onClick={save}>Save store</Button>
 */
export default function Button({
	variant = "primary",
	block = false,
	type = "button",
	className,
	...rest
}: ButtonProps) {
	const classes = [
		"inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-head font-semibold",
		VARIANT_CLASSES[variant],
		block ? "w-full" : "",
		className ?? "",
	];
	return <button type={type} className={classes.join(" ").trim()} {...rest} />;
}

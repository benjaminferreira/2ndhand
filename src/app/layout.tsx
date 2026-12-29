import type { Metadata } from "next";
import { figtree, fredoka } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
	title: "2ndhand",
	description: "Keep track of your thrift stores and what each one is good for.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={`${fredoka.variable} ${figtree.variable}`}>
			<body className="min-h-dvh antialiased">{children}</body>
		</html>
	);
}

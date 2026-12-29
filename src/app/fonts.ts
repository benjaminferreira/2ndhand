import { Figtree, Fredoka } from "next/font/google";

/** Fredoka for headings and buttons, as the --font-fredoka variable. */
export const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });

/** Figtree for body text, as the --font-figtree variable. */
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

import WaveDivider from "@/components/ui/WaveDivider";

/**
 * My stores, empty until stores can be added.
 */
export default function HomePage() {
	return (
		<main className="mx-auto max-w-md px-5 py-8">
			<p className="font-head text-lg font-semibold">2ndhand</p>
			<h1 className="mt-1 text-4xl">My stores</h1>
			<WaveDivider />
			<p className="text-ink-soft">No stores yet.</p>
		</main>
	);
}

import MyStores from "@/components/stores/MyStores";
import { DEFAULT_PINNED } from "@/content/pinned";
import { SAMPLE_STORES } from "@/content/sampleStores";

/**
 * My stores, the home page: her pinned categories, then her stores in order, open first.
 */
export default function HomePage() {
	return (
		<main className="mx-auto max-w-md px-5 py-8">
			<h1 className="mb-6 text-4xl">My stores</h1>
			<MyStores stores={SAMPLE_STORES} pinned={DEFAULT_PINNED} />
		</main>
	);
}

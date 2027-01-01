import { Suspense } from "react";
import MyStoresList from "@/components/stores/MyStoresList";
import StoreListFallback from "@/components/stores/StoreListFallback";
import WaveDivider from "@/components/ui/WaveDivider";
import { SAMPLE_STORES } from "@/content/sampleStores";

/**
 * My stores, the home page: her stores in order, open first.
 */
export default function HomePage() {
	return (
		<main className="mx-auto max-w-md px-5 py-8">
			<h1 className="text-4xl">My stores</h1>
			<WaveDivider />
			<p className="mb-3 text-ink-soft">No filters. Showing closest stores first.</p>
			<Suspense fallback={<StoreListFallback stores={SAMPLE_STORES} picked={[]} />}>
				<MyStoresList stores={SAMPLE_STORES} picked={[]} />
			</Suspense>
		</main>
	);
}

import StoreList from "./StoreList";
import Loading from "../loading";
import { Suspense } from "react";

export default function MyStores() {
	return (
		<main>
			<div>
				<h1 className="text-big">My Stores</h1>
				<p>
					<small>Stores that I have saved.</small>
				</p>
			</div>

			<Suspense fallback={<Loading />}>
				<StoreList />
			</Suspense>
		</main>
	);
}

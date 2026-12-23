import { notFound } from "next/navigation";

export const dynamicParams = true;

export async function generateStaticParams() {
	const res = await fetch("http://localhost:4000/stores");
	const stores = await res.json();

	return stores.map((store) => ({
		id: store.id,
	}));
}

async function getStore(id) {
	const res = await fetch("http://localhost:4000/stores/" + id, {
		next: {
			revalidate: 60,
		},
	});

	if (!res.ok) {
		notFound();
	}

	return res.json();
}

export default async function StoreDetails({ params }) {
	// Next 16: params is a Promise and must be awaited before reading properties
	const { id } = await params;
	const store = await getStore(id);

	return (
		<main>
			<nav>
				<h2>Store Details</h2>
			</nav>
			<div
				key={store.id}
				className="card"
			>
				<div className="card-header">
					<h2>{store.name}</h2>
				</div>
				<div className="card-body">
					<p>{store.about}</p>
					<div className="store-hours cardback">
						<h3>Hours:</h3>
						{store.hours.map((hour, key) => (
							<p key={key}>
								<span>{hour.split(":")[0]}</span>
								<span>{hour.split(":")[1]}</span>
							</p>
						))}
					</div>
					<p>Address: {store.address}</p>
					<p>Phone #: {store.phone}</p>
					<p>
						Website: <a href={store.website}>{store.website}</a>
					</p>
					<div className={`pill ${store.priority}`}>{store.priority} priority</div>
				</div>
			</div>
		</main>
	);
}

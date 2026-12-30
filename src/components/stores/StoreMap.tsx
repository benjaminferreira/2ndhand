import { useId } from "react";
import { DEPARTMENTS, type DepartmentId } from "@/content/departments";
import type { Room } from "@/lib/storeMap/fill";

type MapSize = "card" | "sheet";

interface StoreMapProps {
	/** The five rooms, from storeMap() */
	rooms: readonly Room[];
	/** Card is the small map left of a store's name. Sheet is the big one with room names */
	size?: MapSize;
}

/** Room positions in a 100 by 100 floor plan, in map order: x, y, width, height */
const ROOM_RECTS: Record<DepartmentId, [number, number, number, number]> = {
	clothes: [4, 10, 60, 40],
	kids: [64, 10, 32, 40],
	home: [4, 50, 34, 40],
	books: [38, 50, 26, 40],
	furniture: [64, 50, 32, 40],
};

const LOVED_FILL: Record<DepartmentId, string> = {
	clothes: "fill-dept-clothes",
	kids: "fill-dept-kids",
	home: "fill-dept-home",
	books: "fill-dept-books",
	furniture: "fill-dept-furniture",
};

/** Card maps are 36px and sheet maps 190px. Bigger maps get thicker lines so they read the same */
const SIZES: Record<MapSize, { svg: string; frame: number; door: number }> = {
	card: { svg: "size-9", frame: 2, door: 4 },
	sheet: { svg: "size-47.5", frame: 3, door: 6 },
};

/**
 * StoreMap, a tiny floor plan with one room per department. Loved rooms take their department's
 * color and the rest are grey. It's a drawing, so the button or text around it says what it shows.
 *
 * @example
 * 	<StoreMap rooms={storeMap(store.ratings, picked)} />
 */
export default function StoreMap({ rooms, size = "card" }: StoreMapProps) {
	const { svg, frame, door } = SIZES[size];
	const clipId = useId();
	return (
		<svg className={`block overflow-visible ${svg}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
			{/* Rooms are clipped to the frame, so their outer corners follow its rounding */}
			<clipPath id={clipId}>
				<rect x={4} y={10} width={92} height={80} rx={6} />
			</clipPath>
			<g clipPath={`url(#${clipId})`}>
				{rooms.map((room) => {
					const [x, y, width, height] = ROOM_RECTS[room.department];
					const fill = room.state === "loved" ? LOVED_FILL[room.department] : "fill-room-off";
					return (
						<rect
							key={room.department}
							data-room={room.department}
							data-state={room.state}
							className={`${fill} stroke-surface`}
							x={x}
							y={y}
							width={width}
							height={height}
							strokeWidth={1.5}
							vectorEffect="non-scaling-stroke"
						/>
					);
				})}
			</g>
			<rect
				className="fill-none stroke-ink"
				x={4}
				y={10}
				width={92}
				height={80}
				rx={6}
				strokeWidth={frame}
				vectorEffect="non-scaling-stroke"
			/>
			<line
				className="stroke-surface"
				x1={44}
				y1={90}
				x2={58}
				y2={90}
				strokeWidth={door}
				vectorEffect="non-scaling-stroke"
			/>
			{size === "sheet" &&
				DEPARTMENTS.map((d) => {
					const [x, y, width, height] = ROOM_RECTS[d.id];
					return (
						<text
							key={d.id}
							className="fill-ink font-head font-semibold"
							x={x + width / 2}
							y={y + height / 2 + 2.2}
							fontSize={6.4}
							textAnchor="middle"
						>
							{d.short}
						</text>
					);
				})}
		</svg>
	);
}

"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

let current: Date | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

/** Updates the shared time and tells every component using it */
function tick() {
	current = new Date();
	for (const listener of listeners) listener();
}

/** Ticks again just after the next whole minute, so times change when the clock does */
function schedule() {
	clearTimeout(timer);
	timer = setTimeout(
		() => {
			tick();
			schedule();
		},
		MINUTE - (Date.now() % MINUTE) + 50,
	);
}

/** A phone can sleep with the page open, so catch up as soon as it's visible again */
function onVisible() {
	if (document.visibilityState === "visible") {
		tick();
		schedule();
	}
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	if (listeners.size === 1) {
		current = new Date();
		schedule();
		document.addEventListener("visibilitychange", onVisible);
	}
	return () => {
		listeners.delete(listener);
		if (listeners.size === 0) {
			clearTimeout(timer);
			document.removeEventListener("visibilitychange", onVisible);
		}
	};
}

function getSnapshot() {
	current ??= new Date();
	return current;
}

/**
 * The current time, updated at the top of every minute. Use it only inside a browser-only part of
 * the page (`use(browser())` in a `<Suspense>`), because a prerendered page would show the time it
 * was built.
 *
 * @example
 * 	const now = useNow();
 * 	const status = getOpenStatus(hours, timeZone, now);
 */
export default function useNow(): Date {
	return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

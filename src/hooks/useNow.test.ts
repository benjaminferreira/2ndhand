import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import useNow from "./useNow";

beforeEach(() => {
	vi.useFakeTimers();
	vi.setSystemTime(new Date("2026-10-25T19:15:30Z"));
});

afterEach(() => {
	vi.useRealTimers();
});

test("gives the current time", () => {
	const { result } = renderHook(() => useNow());
	expect(result.current.toISOString()).toBe("2026-10-25T19:15:30.000Z");
});

test("moves on at the next whole minute, not a minute after it started", () => {
	const { result } = renderHook(() => useNow());
	act(() => vi.advanceTimersByTime(29_000));
	expect(result.current.toISOString()).toBe("2026-10-25T19:15:30.000Z");
	act(() => vi.advanceTimersByTime(1_100));
	expect(result.current.getUTCMinutes()).toBe(16);
});

test("keeps ticking every minute", () => {
	const { result } = renderHook(() => useNow());
	act(() => vi.advanceTimersByTime(30_100 + 3 * 60_000));
	expect(result.current.getUTCMinutes()).toBe(19);
});

test("catches up when the page becomes visible again after the phone slept", () => {
	const { result } = renderHook(() => useNow());
	// A sleeping phone skips timers, so move the clock without running them
	vi.setSystemTime(new Date("2026-10-25T21:02:10Z"));
	act(() => {
		document.dispatchEvent(new Event("visibilitychange"));
	});
	expect(result.current.toISOString()).toBe("2026-10-25T21:02:10.000Z");
});

test("stops its timer when nothing uses it", () => {
	const { unmount } = renderHook(() => useNow());
	unmount();
	expect(vi.getTimerCount()).toBe(0);
});

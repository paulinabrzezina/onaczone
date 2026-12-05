"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export const useCurrentYear = (fallback: number) =>
    useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => fallback);

export default function CurrentYear({ fallback }: { fallback: number }) {
    return useCurrentYear(fallback);
}

"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year, read in the browser so it is never stale on a cached page. */
export function FooterYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year}</>;
}

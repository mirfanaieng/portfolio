"use client";

import { useSyncExternalStore } from "react";

/**
 * Reads a browser capability across the server/client boundary.
 *
 * The obvious version is useState(false) plus an effect that measures and sets
 * state, but that renders twice on every mount. useSyncExternalStore gets the
 * real value during the client's first render while still handing the server a
 * fixed snapshot, so there is no cascading render and no hydration mismatch.
 */
function subscribeMedia(query: string) {
  return (onChange: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  };
}

export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

/** True on devices without a precise pointer — phones and most tablets. */
export function useCoarsePointer(): boolean {
  return useMediaQuery("(pointer: coarse)", false);
}

export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)", false);
}

/**
 * A conservative "this device can afford real-time 3D" check.
 *
 * Deliberately pessimistic: the cost of wrongly showing the canvas on a weak
 * device is a janky page, while the cost of wrongly showing the fallback is a
 * slightly less impressive one.
 *
 * The probe creates a throwaway WebGL context, so it is cached at module scope
 * — getSnapshot has to return a stable value or React will loop, and there is
 * no reason to ask the GPU the same question twice per session.
 */
let capabilityCache: boolean | null = null;

function probeCapability(): boolean {
  if (capabilityCache !== null) return capabilityCache;

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const narrow = window.matchMedia("(max-width: 767px)").matches;

  let webgl = false;
  try {
    const probe = document.createElement("canvas");
    // A context that cannot be created here will not be creatable in R3F either.
    webgl = Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl"));
  } catch {
    webgl = false;
  }

  capabilityCache = !narrow && webgl && cores >= 4 && memory >= 4;
  return capabilityCache;
}

/** Stable identity — a new function each render would resubscribe every time. */
const subscribeNever = () => () => {};

export function useCanRender3D(): boolean {
  const reduced = usePrefersReducedMotion();
  const capable = useSyncExternalStore(subscribeNever, probeCapability, () => false);
  return capable && !reduced;
}

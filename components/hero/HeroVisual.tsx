"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

import { NeuralFallback } from "./NeuralFallback";
import { useCanRender3D } from "@/lib/hooks";

/** SSR off and lazily fetched — none of Three.js is in the initial payload. */
const NeuralCoreCanvas = dynamic(
  () => import("@/components/three/NeuralCoreCanvas").then((m) => m.NeuralCoreCanvas),
  { ssr: false, loading: () => null },
);

/**
 * A WebGL context can fail for reasons no capability check predicts — a
 * blocked context, a lost device, a driver the browser has blacklisted. When
 * that happens the fallback takes over silently rather than leaving a hole
 * where the visual should be.
 */
class CanvasBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function HeroVisual() {
  const canRender3D = useCanRender3D();
  const [ready, setReady] = useState(false);

  // Let the headline paint before the scene starts competing for the main
  // thread. The fallback is on screen throughout, so nothing is ever blank.
  useEffect(() => {
    if (!canRender3D) return;
    const idle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(() => setReady(true), { timeout: 1200 })
        : window.setTimeout(() => setReady(true), 400);

    return () => {
      if (typeof window.cancelIdleCallback === "function" && typeof idle === "number") {
        window.cancelIdleCallback(idle);
      } else {
        window.clearTimeout(idle as number);
      }
    };
  }, [canRender3D]);

  if (!canRender3D) {
    return <NeuralFallback />;
  }

  return (
    <div className="relative h-full w-full">
      {/* The SVG sits underneath and fades out once the canvas is live, which
          means there is no loading spinner and no empty frame. */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <NeuralFallback />
      </div>

      {ready ? (
        <CanvasBoundary fallback={<NeuralFallback />}>
          <NeuralCoreCanvas />
        </CanvasBoundary>
      ) : null}
    </div>
  );
}

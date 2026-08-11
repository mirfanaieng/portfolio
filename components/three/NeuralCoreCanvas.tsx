"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";

import { NeuralCore } from "./NeuralCore";

/**
 * Canvas host for the hero scene.
 *
 * Everything expensive is negotiable: device pixel ratio drops on the first
 * sign of a struggling frame budget, and the particle field is dropped
 * entirely below the threshold. The scene is only ever mounted by a dynamic
 * import, so none of the WebGL bundle reaches a first paint.
 */
export function NeuralCoreCanvas() {
  const [dpr, setDpr] = useState(1.5);
  const [quality, setQuality] = useState<"high" | "low">("high");

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // The hero canvas is decorative — the headline beside it carries the meaning.
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setQuality("low");
        }}
        onIncline={() => setDpr(1.75)}
      />
      <AdaptiveDpr pixelated={false} />
      <NeuralCore quality={quality} />
    </Canvas>
  );
}

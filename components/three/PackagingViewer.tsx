"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { cn } from "@/lib/utils";

/**
 * A rigid box you can turn over.
 *
 * The finishes mirror the four the packaging project renders live on its own
 * box — gold leaf foil, kraft eco, silver metallic and matte minimal. As in
 * that project the geometry is procedural, so switching finish is a change of
 * material parameters rather than a second model to download.
 *
 * Lighting is three lights and a contact shadow. No environment map: the drei
 * presets fetch an HDR from a remote host, and nothing on this site should
 * depend on a third-party asset server at runtime.
 */

type Finish = {
  id: string;
  label: string;
  /** The board or wrap. */
  body: string;
  /** Foil, print or edge detail. */
  accent: string;
  metalness: number;
  roughness: number;
  accentMetalness: number;
  accentRoughness: number;
  swatch: string;
};

const finishes: Finish[] = [
  {
    id: "gold",
    label: "Gold Leaf Foil",
    body: "#1b1917",
    accent: "#d4a442",
    metalness: 0.1,
    roughness: 0.62,
    accentMetalness: 0.95,
    accentRoughness: 0.18,
    swatch: "linear-gradient(135deg,#e6c877,#b8892c)",
  },
  {
    id: "kraft",
    label: "Kraft Eco",
    body: "#b08356",
    accent: "#5c4326",
    metalness: 0,
    roughness: 0.94,
    accentMetalness: 0,
    accentRoughness: 0.88,
    swatch: "linear-gradient(135deg,#c99a68,#8a6236)",
  },
  {
    id: "silver",
    label: "Silver Metallic",
    body: "#e8eaee",
    accent: "#9aa3ad",
    metalness: 0.35,
    roughness: 0.35,
    accentMetalness: 1,
    accentRoughness: 0.14,
    swatch: "linear-gradient(135deg,#f2f4f7,#98a1ab)",
  },
  {
    id: "matte",
    label: "Matte Minimal",
    body: "#f4f2ee",
    accent: "#1f2937",
    metalness: 0,
    roughness: 1,
    accentMetalness: 0,
    accentRoughness: 0.95,
    swatch: "linear-gradient(135deg,#ffffff,#d9d6d0)",
  },
];

const BOX = { w: 2.5, h: 0.92, d: 1.7 };
const WALL = 0.055;

function Box({ finish, spin }: { finish: Finish; spin: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);

  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: finish.body,
        metalness: finish.metalness,
        roughness: finish.roughness,
      }),
    [finish],
  );

  const accentMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: finish.accent,
        metalness: finish.accentMetalness,
        roughness: finish.accentRoughness,
      }),
    [finish],
  );

  const liningMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#efe9e0", roughness: 0.95 }),
    [],
  );

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y = spin.current;
      // Tilted forward rather than moving the camera: the default R3F camera
      // looks straight down -Z, so the framing is set by the object.
      group.current.rotation.x = -0.17 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
    if (lid.current) {
      const target = -0.85;
      lid.current.rotation.x += (target - lid.current.rotation.x) * Math.min(1, delta * 2);
    }
  });

  // Dropped below the origin so the open lid, not the base, sits on the
  // optical centre of the frame.
  return (
    <group ref={group} position={[0, -0.5, 0]}>
      {/* Base walls, built as four panels so the box is genuinely open at the top. */}
      <mesh material={bodyMaterial} position={[0, -BOX.h / 2 + WALL / 2, 0]}>
        <boxGeometry args={[BOX.w, WALL, BOX.d]} />
      </mesh>
      <mesh material={liningMaterial} position={[0, -BOX.h / 2 + WALL + 0.002, 0]}>
        <boxGeometry args={[BOX.w - WALL * 2, 0.004, BOX.d - WALL * 2]} />
      </mesh>

      {[
        { pos: [0, 0, BOX.d / 2 - WALL / 2], size: [BOX.w, BOX.h, WALL] },
        { pos: [0, 0, -BOX.d / 2 + WALL / 2], size: [BOX.w, BOX.h, WALL] },
        { pos: [BOX.w / 2 - WALL / 2, 0, 0], size: [WALL, BOX.h, BOX.d] },
        { pos: [-BOX.w / 2 + WALL / 2, 0, 0], size: [WALL, BOX.h, BOX.d] },
      ].map((panel, i) => (
        <mesh
          key={i}
          material={bodyMaterial}
          position={panel.pos as [number, number, number]}
        >
          <boxGeometry args={panel.size as [number, number, number]} />
        </mesh>
      ))}

      {/* Foil band around the base. */}
      <mesh material={accentMaterial} position={[0, -0.18, 0]}>
        <boxGeometry args={[BOX.w + 0.012, 0.1, BOX.d + 0.012]} />
      </mesh>

      {/* Lid, hinged on the back edge. */}
      <group ref={lid} position={[0, BOX.h / 2, -BOX.d / 2]} rotation={[0, 0, 0]}>
        <mesh material={bodyMaterial} position={[0, WALL / 2, BOX.d / 2]}>
          <boxGeometry args={[BOX.w + 0.03, WALL, BOX.d + 0.03]} />
        </mesh>
        <mesh material={liningMaterial} position={[0, -0.004, BOX.d / 2]}>
          <boxGeometry args={[BOX.w - 0.04, 0.004, BOX.d - 0.04]} />
        </mesh>
        {/* Blocked mark on the lid. */}
        <mesh material={accentMaterial} position={[0, WALL + 0.002, BOX.d / 2]}>
          <boxGeometry args={[0.52, 0.006, 0.52]} />
        </mesh>
      </group>
    </group>
  );
}

function Scene({ finish, spin }: { finish: Finish; spin: React.RefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={2.1} />
      <directionalLight position={[-5, 2.5, -3]} intensity={0.8} color="#cfe0ff" />
      <directionalLight position={[0, 1, 6]} intensity={0.5} />
      <Box finish={finish} spin={spin} />
      <ContactShadows
        position={[0, -1.04, 0]}
        opacity={0.3}
        scale={6}
        blur={3.2}
        far={2}
        resolution={512}
      />
    </>
  );
}

export function PackagingViewer() {
  const [finish, setFinish] = useState(finishes[0]);
  const [dragging, setDragging] = useState(false);
  const spin = useRef(0.5);
  const lastX = useRef(0);

  return (
    <div>
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-line bg-linear-to-b from-canvas-soft to-white",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        onPointerDown={(event) => {
          setDragging(true);
          lastX.current = event.clientX;
          (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragging) return;
          spin.current += (event.clientX - lastX.current) * 0.008;
          lastX.current = event.clientX;
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        <div className="h-[22rem] w-full sm:h-[26rem] lg:h-[30rem]">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.15, 7.6], fov: 32 }}
            gl={{ antialias: true, alpha: true }}
          >
            <Scene finish={finish} spin={spin} />
          </Canvas>
        </div>

        <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line bg-white/85 px-3.5 py-1.5 font-mono text-[0.625rem] tracking-[0.12em] text-ink-muted uppercase backdrop-blur">
          Drag to turn
        </p>
      </div>

      <div className="mt-5">
        <p className="eyebrow text-ink-muted">Live finish &amp; foil</p>
        <div
          role="radiogroup"
          aria-label="Box finish"
          className="mt-3 flex flex-wrap gap-2"
        >
          {finishes.map((option) => {
            const selected = option.id === finish.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setFinish(option)}
                className={cn(
                  "group inline-flex items-center gap-2.5 rounded-full border py-2 pr-4 pl-2 text-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  selected
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-canvas text-ink-soft hover:border-line-strong",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 rounded-full ring-1",
                    selected ? "ring-white/40" : "ring-black/10",
                  )}
                  style={{ background: option.swatch }}
                />
                {option.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-faint">
          Rebuilt here from the finish system in the original project. Geometry and
          materials are generated in code — there is no model file to load.
        </p>
      </div>
    </div>
  );
}

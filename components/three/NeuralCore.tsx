"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * The AI neural core.
 *
 * A node lattice built from an icosahedron: the vertices become nodes, the
 * triangle edges become the connections between them, and a translucent
 * nucleus sits inside. Everything is generated here — there is no model file
 * and no texture to fetch.
 *
 * The whole thing is tuned for a white page, which inverts the usual approach.
 * Additive glow is invisible on a bright ground, so depth comes from line
 * opacity and colour temperature instead: near geometry is saturated, far
 * geometry fades toward the page.
 */

const ACCENT = new THREE.Color("#2563eb");
const VIOLET = new THREE.Color("#7c3aed");
const CYAN = new THREE.Color("#06b6d4");

/** Blue at the bottom, violet through the middle, cyan at the top. */
function rampColor(t: number, target: THREE.Color) {
  if (t < 0.5) target.copy(ACCENT).lerp(VIOLET, t * 2);
  else target.copy(VIOLET).lerp(CYAN, (t - 0.5) * 2);
  return target;
}

/**
 * Unique vertices and unique edges for an icosphere.
 *
 * IcosahedronGeometry is non-indexed, so positions repeat once per face.
 * Deduplicating by quantised coordinate gives the node set; walking the
 * resulting triangles gives each connection exactly once.
 */
function buildLattice(radius: number, detail: number) {
  const source = new THREE.IcosahedronGeometry(radius, detail);
  const raw = source.attributes.position.array;

  const lookup = new Map<string, number>();
  const nodes: THREE.Vector3[] = [];
  const triangles: number[] = [];

  for (let i = 0; i < raw.length; i += 3) {
    const key = `${raw[i].toFixed(3)}|${raw[i + 1].toFixed(3)}|${raw[i + 2].toFixed(3)}`;
    let id = lookup.get(key);
    if (id === undefined) {
      id = nodes.length;
      lookup.set(key, id);
      nodes.push(new THREE.Vector3(raw[i], raw[i + 1], raw[i + 2]));
    }
    triangles.push(id);
  }
  source.dispose();

  const seen = new Set<number>();
  const edges: [number, number][] = [];
  for (let i = 0; i < triangles.length; i += 3) {
    const face = [triangles[i], triangles[i + 1], triangles[i + 2]];
    for (let e = 0; e < 3; e++) {
      const a = face[e];
      const b = face[(e + 1) % 3];
      const key = a < b ? a * 100000 + b : b * 100000 + a;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([a, b]);
    }
  }

  return { nodes, edges };
}

function useLatticeGeometry(radius: number, detail: number) {
  return useMemo(() => {
    const { nodes, edges } = buildLattice(radius, detail);

    const positions = new Float32Array(edges.length * 6);
    const colors = new Float32Array(edges.length * 6);
    const scratch = new THREE.Color();

    edges.forEach(([a, b], i) => {
      const from = nodes[a];
      const to = nodes[b];
      positions.set([from.x, from.y, from.z, to.x, to.y, to.z], i * 6);

      rampColor((from.y / radius + 1) / 2, scratch);
      colors.set([scratch.r, scratch.g, scratch.b], i * 6);
      rampColor((to.y / radius + 1) / 2, scratch);
      colors.set([scratch.r, scratch.g, scratch.b], i * 6 + 3);
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    return { geometry, nodes };
  }, [radius, detail]);
}

/* ── Nucleus ───────────────────────────────────────────────────────────── */

const nucleusVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

/**
 * Fresnel-weighted alpha rather than an emissive fill: on a white page a solid
 * bright sphere reads as a hole, while a rim that gains opacity at grazing
 * angles reads as a solid object made of glass.
 */
const nucleusFragment = /* glsl */ `
  uniform vec3 uInner;
  uniform vec3 uOuter;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    float facing = clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0);
    float fresnel = pow(1.0 - facing, 2.4);
    float band = 0.5 + 0.5 * sin(vNormal.y * 3.0 + uTime * 0.6);
    vec3 tint = mix(uInner, uOuter, clamp(band * 0.7 + fresnel * 0.6, 0.0, 1.0));
    // Mostly rim: a filled sphere on a white page reads as a hole punched in it.
    float alpha = 0.07 + fresnel * 0.78;
    gl_FragColor = vec4(tint, alpha);
  }
`;

function Nucleus() {
  const material = useRef<THREE.ShaderMaterial>(null);
  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  const uniforms = useMemo(
    () => ({
      uInner: { value: new THREE.Color("#93b4ff") },
      uOuter: { value: new THREE.Color("#6d3ff5") },
      uTime: { value: 0 },
    }),
    [],
  );

  return (
    <mesh>
      <icosahedronGeometry args={[0.52, 4]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={nucleusVertex}
        fragmentShader={nucleusFragment}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

/* ── Drifting field ────────────────────────────────────────────────────── */

/**
 * Seeded PRNG (mulberry32). The field has to look scattered, not be genuinely
 * random: an unseeded Math.random would give a different cloud on every render
 * and makes the component impure for no benefit.
 */
function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ParticleField({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scratch = new THREE.Color();
    const random = makeRandom(0x5eed);

    for (let i = 0; i < count; i++) {
      // Even distribution over a shell — a naive random angle pair clumps at the poles.
      const u = random() * 2 - 1;
      const theta = random() * Math.PI * 2;
      const r = 2.35 + random() * 1.35;
      const s = Math.sqrt(1 - u * u);
      positions.set([r * s * Math.cos(theta), r * u, r * s * Math.sin(theta)], i * 3);

      rampColor((u + 1) / 2, scratch);
      colors.set([scratch.r, scratch.g, scratch.b], i * 3);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.028;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        vertexColors
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Scene ─────────────────────────────────────────────────────────────── */

const dummy = new THREE.Object3D();
const nodeColor = new THREE.Color();
const pointerWorld = new THREE.Vector3();

export function NeuralCore({ quality = "high" }: { quality?: "high" | "low" }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Group>(null);
  const inner = useRef<THREE.LineSegments>(null);
  const instances = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();

  const detail = quality === "high" ? 1 : 1;
  const radius = 1.95;
  const { geometry: latticeGeometry, nodes } = useLatticeGeometry(radius, detail);
  const innerGeometry = useLatticeGeometry(1.02, quality === "high" ? 2 : 1);

  /** Static per-node colour; the proximity shift is applied per instance. */
  const baseColors = useMemo(
    () =>
      nodes.map((n) => rampColor((n.y / radius + 1) / 2, new THREE.Color()).clone()),
    [nodes, radius],
  );

  const nodeGeometry = useMemo(() => new THREE.SphereGeometry(0.042, 12, 12), []);
  const nodeMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ toneMapped: false }),
    [],
  );

  // Everything built by hand here has to be released by hand.
  useEffect(
    () => () => {
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      latticeGeometry.dispose();
      innerGeometry.geometry.dispose();
    },
    [nodeGeometry, nodeMaterial, latticeGeometry, innerGeometry],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Pointer parallax on the whole assembly, damped so it trails the cursor
    // rather than snapping to it.
    if (group.current) {
      const targetY = state.pointer.x * 0.32;
      const targetX = -state.pointer.y * 0.2;
      group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.2);
      group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 2.2);
    }

    if (shell.current) shell.current.rotation.y += delta * 0.075;
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.13;
      inner.current.rotation.x += delta * 0.045;
    }

    // Where the pointer lands on the z=0 plane, in the lattice's own space.
    pointerWorld.set(
      (state.pointer.x * viewport.width) / 2,
      (state.pointer.y * viewport.height) / 2,
      0,
    );
    if (shell.current) shell.current.worldToLocal(pointerWorld);

    const mesh = instances.current;
    if (!mesh) return;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const distance = node.distanceTo(pointerWorld);
      // 1 directly under the pointer, 0 beyond ~1.6 units away.
      const proximity = Math.max(0, 1 - distance / 1.6);
      const pulse = 0.85 + Math.sin(t * 1.6 + i * 0.9) * 0.12;
      const scale = pulse * (1 + proximity * 1.5);

      dummy.position.copy(node);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      nodeColor.copy(baseColors[i]);
      // Nodes under the pointer deepen rather than glow — brightening washes
      // them out against the white page.
      if (proximity > 0) nodeColor.offsetHSL(0, proximity * 0.1, -proximity * 0.12);
      mesh.setColorAt(i, nodeColor);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={group} scale={1}>
      <group ref={shell}>
        <lineSegments geometry={latticeGeometry}>
          <lineBasicMaterial vertexColors transparent opacity={0.42} depthWrite={false} />
        </lineSegments>

        <instancedMesh
          ref={instances}
          args={[nodeGeometry, nodeMaterial, nodes.length]}
          frustumCulled={false}
        />
      </group>

      <lineSegments ref={inner} geometry={innerGeometry.geometry}>
        <lineBasicMaterial vertexColors transparent opacity={0.12} depthWrite={false} />
      </lineSegments>

      <Nucleus />

      {quality === "high" ? <ParticleField count={260} /> : null}
    </group>
  );
}

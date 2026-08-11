"use client";

import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import { useRef } from "react";

import { useCanRender3D } from "@/lib/hooks";
import { DeviceFrame } from "./BrowserFrame";
import Image from "next/image";

const PackagingViewer = dynamic(
  () => import("@/components/three/PackagingViewer").then((m) => m.PackagingViewer),
  { ssr: false, loading: () => <ViewerSkeleton /> },
);

function ViewerSkeleton() {
  return (
    <div className="grid h-[22rem] w-full place-items-center rounded-2xl border border-line bg-canvas-soft sm:h-[26rem] lg:h-[30rem]">
      <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-ink-faint uppercase">
        Preparing the scene
      </p>
    </div>
  );
}

/**
 * The 3D viewer is only fetched once this section is close to the viewport, and
 * only on devices that can afford it — a case study opened on a phone should
 * not pay for a WebGL bundle it will never mount.
 */
export function PackagingExperience({ mobileShot }: { mobileShot: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "300px" });
  const canRender3D = useCanRender3D();

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8">
        {near && canRender3D ? (
          <PackagingViewer />
        ) : (
          <div className="grid h-[22rem] w-full place-items-center rounded-2xl border border-line bg-linear-to-b from-canvas-soft to-white px-8 text-center sm:h-[26rem] lg:h-[30rem]">
            <div>
              <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-ink-faint uppercase">
                Interactive 3D
              </p>
              <p className="mt-3 max-w-xs text-sm text-ink-muted">
                The rigid box viewer runs on desktop, where there is enough headroom
                for it. Open the live project for the full scroll-directed scene.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-4">
        <DeviceFrame className="mx-auto max-w-[15rem]">
          <div className="relative aspect-[390/844] w-full">
            <Image
              src={mobileShot}
              alt="The packaging site running on a phone"
              fill
              sizes="240px"
              className="object-cover object-top"
            />
          </div>
        </DeviceFrame>
        <p className="mt-4 text-center text-xs text-ink-faint">
          The same 3D world, reframed for a narrow viewport.
        </p>
      </div>
    </div>
  );
}

"use client";

import { Suspense, type MutableRefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { HeroObject } from "./hero-object";

interface HeroCanvasProps {
  quality: "high" | "low";
  progressRef: MutableRefObject<number>;
  pointerTilt: boolean;
  idleSpin: boolean;
  offsetX?: number;
}

// Self-contained lighting rig — no remote HDR/environment fetch, no
// postprocessing pipeline. The glow reads through ACES tone mapping +
// strong emissive intensity on the lattice, and the CSS glow layered behind
// the canvas in HeroShowcase; this keeps the object dependency-free and
// resilient to network/GPU conditions on the visitor's machine.
export function HeroCanvas({
  quality,
  progressRef,
  pointerTilt,
  idleSpin,
  offsetX = 0,
}: HeroCanvasProps) {
  return (
    <Canvas
      camera={{ position: [2.6, 1.4, 4.2], fov: 34 }}
      dpr={quality === "high" ? [1, 1.75] : [1, 1]}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 3]} intensity={1.5} color="#FCFCFA" />
      <directionalLight position={[-3, -1, -2]} intensity={0.8} color="#3F72AF" />
      <directionalLight position={[0, -3, 4]} intensity={0.5} color="#FCFCFA" />
      <pointLight
        position={[0, 0, 0]}
        intensity={quality === "high" ? 2.2 : 1.2}
        color="#E67E22"
        distance={5}
      />

      {/* Synthetic in-scene environment — gives the glass shell something to
          actually reflect/refract (transmission materials render flat
          without one). Built from Lightformer planes, not an external HDR
          file, so there's still no network dependency. Skipped on low
          quality (mobile/coarse-pointer) to protect frame budget. */}
      {quality === "high" && (
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={2.5}
            color="#FCFCFA"
            position={[4, 4, 3]}
            scale={[4, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#E67E22"
            position={[-3, -1, -2]}
            scale={[3, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#3F72AF"
            position={[0, 3, -4]}
            scale={5}
            target={[0, 0, 0]}
          />
        </Environment>
      )}

      <Suspense fallback={null}>
        <HeroObject
          quality={quality}
          progressRef={progressRef}
          pointerTilt={pointerTilt}
          idleSpin={idleSpin}
          offsetX={offsetX}
        />
      </Suspense>
    </Canvas>
  );
}

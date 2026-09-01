"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface HeroObjectProps {
  quality: "high" | "low";
  progressRef: MutableRefObject<number>;
  pointerTilt: boolean;
  idleSpin: boolean;
  offsetX?: number;
}

const MODEL_URL = "/models/greeting-robot.glb";
// Camera sits to the model's upper-right, so this is its natural eye-contact pose.
const FORWARD_YAW = -0.55;
const FORWARD_PITCH = -0.06;

// The signature mark: a loaded character model (greeting robot) rendered in
// the same orange transmissive-glass PBR treatment the previous procedural
// shell used. The GLB ships with no materials/textures/animations, but its
// node hierarchy has a dedicated "NULL for Animation arm" pivot — clearly
// built for a wave gesture that was never authored — so that drives the
// idle wave here. Embedded Camera/Light nodes from the export are stripped
// so they don't fight this scene's own lighting rig.
export function HeroObject({
  quality,
  progressRef,
  pointerTilt,
  idleSpin,
  offsetX = 0,
}: HeroObjectProps) {
  const rootRef = useRef<THREE.Group>(null);
  const modelGroupRef = useRef<THREE.Group>(null);
  const armPivotRef = useRef<THREE.Object3D | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const isHovered = useRef(false);

  const { scene } = useGLTF(MODEL_URL);

  const materials = useMemo(() => {
    const make = (color: string, metalness = 0.25) =>
      new THREE.MeshPhysicalMaterial({
        color,
        roughness: quality === "high" ? 0.22 : 0.38,
        metalness,
        clearcoat: quality === "high" ? 0.8 : 0,
        clearcoatRoughness: 0.16,
        envMapIntensity: quality === "high" ? 1.2 : 0.7,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide,
      });

    const eyes = make("#55E6FF", 0.1);
    eyes.emissive = new THREE.Color("#22D3EE");
    eyes.emissiveIntensity = quality === "high" ? 2.4 : 1.3;

    return {
      body: make("#183B5B", 0.45), // intelligence and trust
      accent: make("#E67E22", 0.3), // creativity and action
      shell: make("#F2E8D5", 0.12), // warmth and approachability
      dark: make("#202A33", 0.55),
      eyes,
    };
  }, [quality]);

  // Own clone per mount so quality-swaps or future re-renders don't mutate
  // drei's cached source scene shared across instances.
  const model = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    const toRemove: THREE.Object3D[] = [];
    model.traverse((obj) => {
      // The export baked in its own camera + directional lights — remove
      // them so they don't double up against this scene's lighting rig.
      if ((obj as THREE.Light).isLight || (obj as THREE.Camera).isCamera) {
        toRemove.push(obj);
        return;
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const name = mesh.name;
        if (/eyes/i.test(name)) mesh.material = materials.eyes;
        else if (/mouth/i.test(name)) mesh.material = materials.dark;
        else if (/head|hand/i.test(name)) mesh.material = materials.shell;
        else if (/shoulder|forearm|circle|ears/i.test(name)) mesh.material = materials.accent;
        else mesh.material = materials.body;
      }
      if (/NULL for Animation arm|Arm_R$/i.test(obj.name) && !armPivotRef.current) {
        armPivotRef.current = obj;
      }
    });
    toRemove.forEach((obj) => obj.parent?.remove(obj));
  }, [model, materials]);

  useEffect(() => {
    if (!pointerTilt) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerTilt]);

  const armRestRotation = useRef<number | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const progress = progressRef.current; // 0 = hero start, 1 = hero scrolled past

    // Wave only when the cursor directly intersects the robot.
    if (idleSpin && armPivotRef.current) {
      if (armRestRotation.current === null) {
        armRestRotation.current = armPivotRef.current.rotation.z;
      }
      const rest = armRestRotation.current;
      const target = isHovered.current ? rest + 0.28 + Math.sin(t * 5.2) * 0.32 : rest;
      armPivotRef.current.rotation.z = THREE.MathUtils.damp(
        armPivotRef.current.rotation.z,
        target,
        8,
        delta,
      );
    }

    // The robot follows the cursor with restrained, face-like movement.
    if (pointerTilt && rootRef.current) {
      const targetX = FORWARD_PITCH + pointer.current.y * 0.18;
      const targetY = FORWARD_YAW + pointer.current.x * 0.32;
      const targetZ = -pointer.current.x * 0.04;
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetX,
        5,
        delta,
      );
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetY,
        5,
        delta,
      );
      rootRef.current.rotation.z = THREE.MathUtils.damp(
        rootRef.current.rotation.z,
        targetZ,
        5,
        delta,
      );
    }

    // Scroll-driven "materialize": the old procedural shell exploded its
    // panels apart on scroll. That doesn't translate to a character mesh —
    // an exploding robot reads as broken, not intentional — so scroll
    // progress instead drives a fade + gentle rise, echoing the same
    // "state changes as you scroll" idea without the mismatched visual.
    if (modelGroupRef.current) {
      modelGroupRef.current.position.y = progress * 0.25;
      modelGroupRef.current.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh && mesh.material && "opacity" in mesh.material) {
          (mesh.material as THREE.Material & { opacity: number }).opacity = THREE.MathUtils.lerp(
            0.9,
            0.55,
            progress,
          );
        }
      });
    }
  });

  return (
    <group
      ref={rootRef}
      position={[offsetX, 0, 0]}
      rotation={[FORWARD_PITCH, FORWARD_YAW, 0]}
      onPointerOver={(event) => {
        event.stopPropagation();
        isHovered.current = true;
      }}
      onPointerOut={() => {
        isHovered.current = false;
      }}
    >
      <group ref={modelGroupRef} scale={2.4}>
        <primitive object={model} />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);

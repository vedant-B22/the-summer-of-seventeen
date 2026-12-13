"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, useTexture } from "@react-three/drei";
import * as THREE from "three";

function BookMesh({
  mouseRef,
  scrollProgressRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [frontTex, spineTex, backTex] = useTexture([
    "/cover-front.jpg",
    "/cover-spine.jpg",
    "/cover-back.jpg",
  ]);

  frontTex.colorSpace = THREE.SRGBColorSpace;
  spineTex.colorSpace = THREE.SRGBColorSpace;
  backTex.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY =
      -0.38 +
      mouseRef.current.x * 0.45 +
      scrollProgressRef.current * Math.PI * 1.15;
    const targetX = mouseRef.current.y * 0.22;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      Math.min(1, delta * 4.5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      Math.min(1, delta * 4.5)
    );
  });

  // Paperback dimensions (roughly 6 x 9.3 x 0.65 ratio)
  const w = 2.1;
  const h = 3.26;
  const d = 0.26;

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        {/* 0: right (page edges), 1: left (spine), 2: top, 3: bottom, 4: front, 5: back */}
        <meshStandardMaterial attach="material-0" color="#F3E6CE" roughness={0.85} />
        <meshStandardMaterial attach="material-1" map={spineTex} roughness={0.55} />
        <meshStandardMaterial attach="material-2" color="#EFE0C2" roughness={0.85} />
        <meshStandardMaterial attach="material-3" color="#EFE0C2" roughness={0.85} />
        <meshStandardMaterial attach="material-4" map={frontTex} roughness={0.45} metalness={0.04} />
        <meshStandardMaterial attach="material-5" map={backTex} roughness={0.5} metalness={0.04} />
      </mesh>
    </group>
  );
}

export default function Book3DCanvas({
  mouseRef,
  scrollProgressRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.4], fov: 38 }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.85} color="#FFF4D9" />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.7}
        color="#FFF4D9"
        castShadow
      />
      {/* Golden rim light */}
      <spotLight
        position={[-4, 2, -3]}
        intensity={2.4}
        color="#E8A33D"
        angle={0.6}
        penumbra={0.8}
      />
      <BookMesh mouseRef={mouseRef} scrollProgressRef={scrollProgressRef} />
      <ContactShadows
        position={[0, -1.85, 0]}
        opacity={0.42}
        scale={7}
        blur={2.4}
        far={3}
        color="#1A1008"
      />
    </Canvas>
  );
}

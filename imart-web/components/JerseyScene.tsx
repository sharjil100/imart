"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, useTexture, Sparkles, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function JerseyPlane() {
  const mesh = useRef<THREE.Mesh>(null);
  const tex = useTexture("/img/feature-jersey.png");
  const { viewport } = useThree();

  // Scale the plane to fit a portrait jersey nicely within the canvas.
  const w = Math.min(viewport.width * 0.6, 4.2);
  const h = w * 1.5;

  useFrame((state) => {
    if (!mesh.current) return;
    const { x, y } = state.pointer;
    // Mouse parallax — eased toward the cursor.
    mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, x * 0.35, 0.06);
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, -y * 0.25, 0.06);
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.9}>
      <mesh ref={mesh}>
        <planeGeometry args={[w, h, 1, 1]} />
        <meshStandardMaterial
          map={tex}
          transparent
          roughness={0.6}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

export default function JerseyScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#ffd9b0" />
      <directionalLight position={[-4, -2, 2]} intensity={1.1} color="#2ee6c8" />
      <Suspense fallback={null}>
        <JerseyPlane />
        <Environment preset="city" />
      </Suspense>
      <Sparkles count={60} scale={9} size={3} speed={0.4} color="#ffb43a" opacity={0.5} />
    </Canvas>
  );
}

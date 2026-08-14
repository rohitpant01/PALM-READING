"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Edges, Cylinder, Torus } from "@react-three/drei";
import * as THREE from "three";

export function ZodiacWheel3D() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (groupRef.current) {
      // Extremely slow continuous rotation
      groupRef.current.rotation.z -= 0.0005;

      // Subtle mouse parallax
      targetRotation.current.x = mouse.y * 0.1;
      targetRotation.current.y = mouse.x * 0.1;
      
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }
  });

  const antiqueGold = new THREE.MeshStandardMaterial({
    color: "#C7A66A",
    metalness: 0.8,
    roughness: 0.3,
  });

  const darkBrass = new THREE.MeshStandardMaterial({
    color: "#8C8376",
    metalness: 0.9,
    roughness: 0.5,
  });

  const { viewport } = useThree();

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      {/* Add localized lighting to make the antique gold pop */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#FCFBF7" castShadow />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#C7A66A" />

      {/* Responsive scaling based on viewport width */}
      <group ref={groupRef} rotation={[-0.4, 0.3, 0]} scale={(viewport.width < 4) ? 0.25 : 0.4} position={[0, 0, -1]}>
        
        {/* Main Base Plate */}
        <mesh material={darkBrass} castShadow receiveShadow position={[0, 0, -0.2]}>
          <cylinderGeometry args={[4.5, 4.5, 0.2, 64]} />
        </mesh>

        {/* Outer Ring */}
        <mesh material={antiqueGold} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[4, 0.15, 16, 64]} />
        </mesh>

        {/* Inner Ring */}
        <mesh material={antiqueGold} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]} castShadow>
          <torusGeometry args={[3, 0.05, 16, 64]} />
        </mesh>

        {/* Center Sun/Compass Star */}
        <mesh material={antiqueGold} position={[0, 0.1, 0.2]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.1, 8]} />
        </mesh>
        
        {/* Radiating lines (simulating engravings) */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} rotation={[Math.PI / 2, 0, angle]} position={[0, 0.1, 0.1]} material={antiqueGold}>
              <boxGeometry args={[0.04, 6, 0.05]} />
            </mesh>
          );
        })}

        {/* Zodiac "Symbols" (Simulated with extruded geometric tokens) */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const x = Math.cos(angle) * 3.5;
          const y = Math.sin(angle) * 3.5;
          return (
            <group key={`token-${i}`} position={[x, y, 0.15]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={antiqueGold} castShadow>
                <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
              </mesh>
              {/* Central small diamond per token */}
              <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]} position={[0, 0, 0.08]} material={darkBrass}>
                <boxGeometry args={[0.3, 0.3, 0.1]} />
              </mesh>
            </group>
          );
        })}

      </group>
    </Float>
  );
}

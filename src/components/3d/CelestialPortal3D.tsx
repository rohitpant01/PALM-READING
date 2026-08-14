"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Box, Cylinder } from "@react-three/drei";
import * as THREE from "three";

export function CelestialPortal3D() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse, viewport } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  // Materials
  const creamMarble = new THREE.MeshStandardMaterial({
    color: "#FAFAF8",
    roughness: 0.7,
    metalness: 0.1,
  });

  const antiqueGold = new THREE.MeshStandardMaterial({
    color: "#C7A66A",
    roughness: 0.3,
    metalness: 0.8,
  });

  const innerPortalMaterial = new THREE.MeshBasicMaterial({
    color: "#FAFAF8",
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide,
  });

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle mouse parallax
      targetRotation.current.x = mouse.y * 0.05;
      targetRotation.current.y = mouse.x * 0.05;
      
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
      
      // Slight floating
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 - 0.5;
    }
  });

  return (
    <group 
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={(viewport.width < 4) ? 0.6 : 1.0}
    >
      
      {/* Arch Structure */}
      {/* Left Pillar */}
      <mesh position={[-1.8, 0, 0]} material={creamMarble} castShadow receiveShadow>
        <boxGeometry args={[0.6, 5, 0.6]} />
      </mesh>
      {/* Right Pillar */}
      <mesh position={[1.8, 0, 0]} material={creamMarble} castShadow receiveShadow>
        <boxGeometry args={[0.6, 5, 0.6]} />
      </mesh>
      {/* Top Arch (Approximated with a half torus) */}
      <mesh position={[0, 2.5, 0]} material={creamMarble} castShadow receiveShadow rotation={[0, 0, 0]}>
        <torusGeometry args={[1.8, 0.3, 16, 64, Math.PI]} />
      </mesh>

      {/* Antique Gold Accents */}
      {/* Left Pillar Base & Cap */}
      <mesh position={[-1.8, -2.5, 0]} material={antiqueGold} castShadow>
        <boxGeometry args={[0.8, 0.2, 0.8]} />
      </mesh>
      <mesh position={[-1.8, 2.5, 0]} material={antiqueGold} castShadow>
        <boxGeometry args={[0.7, 0.1, 0.7]} />
      </mesh>
      {/* Right Pillar Base & Cap */}
      <mesh position={[1.8, -2.5, 0]} material={antiqueGold} castShadow>
        <boxGeometry args={[0.8, 0.2, 0.8]} />
      </mesh>
      <mesh position={[1.8, 2.5, 0]} material={antiqueGold} castShadow>
        <boxGeometry args={[0.7, 0.1, 0.7]} />
      </mesh>
      {/* Inner Arch Gold Trim */}
      <mesh position={[0, 2.5, 0]} material={antiqueGold} castShadow>
        <torusGeometry args={[1.5, 0.05, 16, 64, Math.PI]} />
      </mesh>

      {/* Inner Portal Glow */}
      <mesh position={[0, 0.5, -0.1]}>
        <planeGeometry args={[3, 4]} />
        <meshBasicMaterial 
          color="#C7A66A" 
          transparent 
          opacity={hovered ? 0.3 : 0.1} 
          depthWrite={false}
        />
      </mesh>
      
      {/* Portal Top Glow Curve */}
      <mesh position={[0, 2.5, -0.1]}>
        <circleGeometry args={[1.5, 32, 0, Math.PI]} />
        <meshBasicMaterial 
          color="#C7A66A" 
          transparent 
          opacity={hovered ? 0.3 : 0.1} 
          depthWrite={false}
        />
      </mesh>

      <Sparkles 
        count={hovered ? 80 : 30} 
        scale={[3, 5, 2]} 
        position={[0, 0, 0]} 
        size={2} 
        speed={0.4} 
        opacity={0.5} 
        color="#C7A66A" 
      />

    </group>
  );
}

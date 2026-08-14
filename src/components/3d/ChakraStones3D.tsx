"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import * as THREE from "three";

// Natural gemstone colors for chakras (muted, physical, not neon)
const chakraColors = [
  "#5C2C35", // Root (Deep Burgundy/Garnet)
  "#C87355", // Sacral (Carnelian/Terracotta)
  "#C7A66A", // Solar Plexus (Citrine/Antique Gold)
  "#6A8C73", // Heart (Jade/Moss Green)
  "#7B95A6", // Throat (Blue Lace Agate/Muted Blue)
  "#5A5573", // Third Eye (Lapis/Muted Indigo)
  "#E5DED0", // Crown (Clear Quartz/Warm Pearl)
];

function Gemstone({ color, position, index }: { color: string, position: [number, number, number], index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Slow rotation
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.z += 0.002;

      // Sequential subtle floating offset based on index
      const time = state.clock.elapsedTime;
      meshRef.current.position.y = position[1] + Math.sin(time + index * 0.5) * 0.1;
    }

    if (materialRef.current) {
      // Subtle pulsing emission based on sequence
      const time = state.clock.elapsedTime;
      const pulse = (Math.sin(time * 1.5 - index) + 1) / 2; // 0 to 1
      materialRef.current.emissiveIntensity = 0.1 + pulse * 0.15; // Very subtle
    }
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      {/* Slightly irregular geometry for a tumbled stone look */}
      <icosahedronGeometry args={[0.4, 2]} />
      <meshPhysicalMaterial 
        ref={materialRef}
        color={color}
        emissive={color}
        emissiveIntensity={0.1}
        roughness={0.2}
        metalness={0.1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        transmission={0.4}
        thickness={0.5}
      />
    </mesh>
  );
}

export function ChakraStones3D() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse, viewport } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (groupRef.current) {
      // Subtle mouse parallax
      targetRotation.current.x = mouse.y * 0.1;
      targetRotation.current.y = mouse.x * 0.1;
      
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef} scale={(viewport.width < 4) ? 0.6 : 1.0}>
        {/* Arrange vertically from bottom to top */}
        {chakraColors.map((color, index) => {
          const yPos = (index - 3) * 1.2; // Centers around 0
          return (
            <Gemstone 
              key={index} 
              color={color} 
              position={[0, yPos, 0]} 
              index={index} 
            />
          );
        })}
        
        {/* Subtle connecting light beam (very faint) */}
        <mesh position={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.02, 0.02, 8, 8]} />
          <meshBasicMaterial color="#C7A66A" transparent opacity={0.15} />
        </mesh>
      </group>
    </Float>
  );
}

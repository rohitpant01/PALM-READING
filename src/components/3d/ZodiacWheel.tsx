'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

export function ZodiacWheel() {
  const wheelRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Materials
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: '#C8A97E',
    metalness: 0.9,
    roughness: 0.3,
  });

  const activeGoldMaterial = new THREE.MeshStandardMaterial({
    color: '#D4B895',
    emissive: '#C8A97E',
    emissiveIntensity: 0.4,
    metalness: 1,
    roughness: 0.1,
  });

  const darkMetalMaterial = new THREE.MeshStandardMaterial({
    color: '#2C2A29',
    metalness: 0.7,
    roughness: 0.8,
  });

  // Create 12 markers for zodiac signs
  const markers = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      arr.push({
        position: [Math.cos(angle) * 1.8, Math.sin(angle) * 1.8, 0],
        rotation: [0, 0, angle],
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (shouldReduceMotion) return;
    const t = state.clock.getElapsedTime();

    if (wheelRef.current) {
      // Extremely slow rotation
      wheelRef.current.rotation.z = -(t * 0.05);

      // Parallax hover effect
      const targetRotX = hovered ? (state.pointer.y * Math.PI) / 10 : 0;
      const targetRotY = hovered ? (state.pointer.x * Math.PI) / 10 : 0;
      
      wheelRef.current.rotation.x += (targetRotX - wheelRef.current.rotation.x) * 0.05;
      wheelRef.current.rotation.y += (targetRotY - wheelRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group 
      ref={wheelRef}
      onPointerOver={() => setHovered(true)} 
      onPointerOut={() => setHovered(false)}
      rotation={[-Math.PI / 6, 0, 0]} // Tilt slightly back
    >
      {/* Outer Ring */}
      <Torus args={[2, 0.15, 32, 64]}>
        <primitive object={goldMaterial} attach="material" />
      </Torus>
      
      {/* Inner Track */}
      <Torus args={[1.6, 0.05, 16, 64]}>
        <primitive object={darkMetalMaterial} attach="material" />
      </Torus>

      {/* Zodiac Markers (12 divisions) */}
      {markers.map((marker, i) => (
        <group key={i} position={marker.position as [number, number, number]} rotation={marker.rotation as [number, number, number]}>
          <Cylinder args={[0.08, 0.08, 0.1, 16]} rotation={[Math.PI / 2, 0, 0]}>
             <primitive object={hovered ? activeGoldMaterial : goldMaterial} attach="material" />
          </Cylinder>
          {/* Subtle line pointing inward */}
          <Cylinder args={[0.02, 0.02, 0.4, 8]} position={[0, -0.2, 0]}>
             <primitive object={goldMaterial} attach="material" />
          </Cylinder>
        </group>
      ))}

      {/* Center abstract astrolabe element */}
      <Cylinder args={[0.3, 0.3, 0.05, 32]} rotation={[Math.PI / 2, 0, 0]}>
        <primitive object={goldMaterial} attach="material" />
      </Cylinder>
      <Torus args={[0.4, 0.02, 16, 32]}>
        <primitive object={darkMetalMaterial} attach="material" />
      </Torus>
    </group>
  );
}

'use client';

import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

export function TarotCard3D() {
  const cardRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { viewport } = useThree();

  // Materials
  const paperMaterial = new THREE.MeshStandardMaterial({
    color: '#F5F0E6', // Champagne
    roughness: 0.9,
    metalness: 0.1,
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: '#C8A97E',
    metalness: 1.0,
    roughness: 0.2,
  });

  const burgundyMaterial = new THREE.MeshStandardMaterial({
    color: '#5C2C35',
    roughness: 0.8,
    metalness: 0.1,
  });

  useFrame((state) => {
    if (shouldReduceMotion) return;
    const t = state.clock.getElapsedTime();

    if (cardRef.current) {
      // Base slow rotation and float
      const baseY = Math.sin(t * 0.5) * 0.1;
      const baseRotY = Math.sin(t * 0.2) * 0.2;
      const baseRotX = Math.cos(t * 0.3) * 0.05;

      // Target positions for interpolation (spring-like effect on hover)
      const targetZ = hovered ? 0.5 : 0;
      const targetRotX = hovered ? (state.pointer.y * Math.PI) / 8 : baseRotX;
      const targetRotY = hovered ? (state.pointer.x * Math.PI) / 8 : baseRotY;

      // Smoothly interpolate
      cardRef.current.position.y += (baseY - cardRef.current.position.y) * 0.05;
      cardRef.current.position.z += (targetZ - cardRef.current.position.z) * 0.1;
      
      cardRef.current.rotation.x += (targetRotX - cardRef.current.rotation.x) * 0.1;
      cardRef.current.rotation.y += (targetRotY - cardRef.current.rotation.y) * 0.1;
    }
  });

  return (
    <group 
      ref={cardRef} 
      onPointerOver={() => setHovered(true)} 
      onPointerOut={() => setHovered(false)}
      scale={(viewport.width < 4) ? 0.6 : 1.0}
    >
      {/* Main Card Body (Realistic thickness and slight bevel) */}
      <RoundedBox args={[2, 3.5, 0.05]} radius={0.05} smoothness={4}>
        <primitive object={paperMaterial} attach="material" />
      </RoundedBox>

      {/* Gold Foil Border (Front) */}
      <RoundedBox args={[1.8, 3.3, 0.06]} radius={0.02} smoothness={2} position={[0, 0, 0.001]}>
        <primitive object={goldMaterial} attach="material" />
      </RoundedBox>
      
      {/* Inner paper to make the border look embossed (Front) */}
      <RoundedBox args={[1.7, 3.2, 0.07]} radius={0.02} smoothness={2} position={[0, 0, 0.002]}>
        <primitive object={paperMaterial} attach="material" />
      </RoundedBox>

      {/* Simple mystical geometric symbol on the front */}
      <mesh position={[0, 0.5, 0.036]}>
        <circleGeometry args={[0.4, 32]} />
        <primitive object={burgundyMaterial} attach="material" />
      </mesh>
      
      <mesh position={[0, 0.5, 0.037]}>
        <circleGeometry args={[0.35, 32]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      
      {/* Small star symbol in the center */}
      <mesh position={[0, 0.5, 0.038]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.2, 0.2]} />
        <primitive object={burgundyMaterial} attach="material" />
      </mesh>

      {/* Card Back Design */}
      <RoundedBox args={[1.8, 3.3, 0.06]} radius={0.02} smoothness={2} position={[0, 0, -0.001]}>
        <primitive object={burgundyMaterial} attach="material" />
      </RoundedBox>
      
      {/* Gold filigree abstraction on the back */}
      <mesh position={[0, 0, -0.032]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.6, 3.1]} />
        <meshStandardMaterial color="#C8A97E" metalness={1} roughness={0.3} wireframe />
      </mesh>
    </group>
  );
}

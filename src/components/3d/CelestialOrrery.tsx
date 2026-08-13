'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Ring, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

export function CelestialOrrery() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  
  const planet1Ref = useRef<THREE.Group>(null);
  const planet2Ref = useRef<THREE.Group>(null);
  
  const shouldReduceMotion = useReducedMotion();

  // Materials
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: '#C8A97E',
    metalness: 0.8,
    roughness: 0.2,
  });

  const ivoryMaterial = new THREE.MeshStandardMaterial({
    color: '#FAFAF8',
    metalness: 0.1,
    roughness: 0.8,
  });

  const burgundyMaterial = new THREE.MeshStandardMaterial({
    color: '#5C2C35',
    metalness: 0.3,
    roughness: 0.7,
  });

  useFrame((state) => {
    if (shouldReduceMotion) return;
    
    const t = state.clock.getElapsedTime();
    
    // Slow rotation of rings
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.05;
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.03;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.04;
    
    // Planet orbits
    if (planet1Ref.current) {
      planet1Ref.current.position.x = Math.cos(t * 0.2) * 2.5;
      planet1Ref.current.position.z = Math.sin(t * 0.2) * 2.5;
    }
    
    if (planet2Ref.current) {
      planet2Ref.current.position.y = Math.cos(t * 0.15) * 3.5;
      planet2Ref.current.position.z = Math.sin(t * 0.15) * 3.5;
    }

    // Subtle Parallax based on mouse
    if (groupRef.current) {
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Sun/Star */}
      <Sphere args={[0.6, 64, 64]}>
        <meshStandardMaterial 
          color="#F5F0E6" 
          emissive="#C8A97E" 
          emissiveIntensity={0.5} 
          roughness={0.2} 
          metalness={0.8} 
        />
      </Sphere>

      {/* Orbital Rings */}
      <Ring ref={ring1Ref} args={[2.48, 2.5, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <primitive object={goldMaterial} attach="material" />
      </Ring>
      <Ring ref={ring2Ref} args={[3.48, 3.5, 64]} rotation={[0, Math.PI / 4, 0]}>
        <primitive object={goldMaterial} attach="material" />
      </Ring>
      <Ring ref={ring3Ref} args={[4.48, 4.5, 64]} rotation={[Math.PI / 3, 0, Math.PI / 6]}>
        <primitive object={goldMaterial} attach="material" />
      </Ring>

      {/* Planets */}
      <group ref={planet1Ref}>
        <Sphere args={[0.2, 32, 32]}>
          <primitive object={burgundyMaterial} attach="material" />
        </Sphere>
      </group>
      
      <group ref={planet2Ref}>
        <Sphere args={[0.15, 32, 32]}>
          <primitive object={ivoryMaterial} attach="material" />
        </Sphere>
        {/* Tiny moon for planet 2 */}
        <Sphere args={[0.05, 16, 16]} position={[0.3, 0.1, 0]}>
          <primitive object={goldMaterial} attach="material" />
        </Sphere>
      </group>

      {/* Subtle Dust/Stars within the Orrery */}
      <Stars radius={10} depth={10} count={500} factor={2} saturation={0} fade speed={shouldReduceMotion ? 0 : 0.5} />
    </group>
  );
}

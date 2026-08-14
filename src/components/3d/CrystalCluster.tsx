'use client';

import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

export function CrystalCluster() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { viewport } = useThree();

  // Crystal geometries
  // We use Icosahedron geometry heavily modified or just simple cylinders to simulate raw quartz points
  const crystalGeo1 = new THREE.CylinderGeometry(0, 0.5, 2, 6, 1);
  const crystalGeo2 = new THREE.CylinderGeometry(0, 0.4, 1.5, 6, 1);
  const crystalGeo3 = new THREE.CylinderGeometry(0, 0.3, 1.2, 5, 1);

  useFrame((state) => {
    if (shouldReduceMotion) return;
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Base rotation
      groupRef.current.rotation.y = t * 0.1;

      // On hover, gently tilt toward the user
      const targetRotX = hovered ? (state.pointer.y * Math.PI) / 8 : 0;
      const targetRotZ = hovered ? -(state.pointer.x * Math.PI) / 8 : 0;

      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.1;
      groupRef.current.rotation.z += (targetRotZ - groupRef.current.rotation.z) * 0.1;
    }
  });

  // Reusable refractive material settings for luxury crystal
  const materialProps = {
    thickness: 1.5,
    roughness: 0.1,
    transmission: 0.95,
    ior: 1.5,
    chromaticAberration: 0.05,
    backside: true,
  };

  return (
    <Float 
      speed={shouldReduceMotion ? 0 : 1.5} 
      rotationIntensity={shouldReduceMotion ? 0 : 0.5} 
      floatIntensity={shouldReduceMotion ? 0 : 1}
    >
      <group 
        ref={groupRef}
        onPointerOver={() => setHovered(true)} 
        onPointerOut={() => setHovered(false)}
        scale={(viewport.width < 4) ? 0.6 : 1.0}
      >
        {/* Center large crystal (Clear/Warm Quartz) */}
        <mesh geometry={crystalGeo1} position={[0, 0.5, 0]} castShadow receiveShadow>
          <MeshTransmissionMaterial {...materialProps} color="#FAFAF8" resolution={512} />
        </mesh>
        
        {/* Bottom base geometry to ground the points */}
        <mesh position={[0, -0.4, 0]}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#C8A97E" metalness={0.8} roughness={0.4} />
        </mesh>

        {/* Side crystal 1 (Rose Quartz tint) */}
        <mesh geometry={crystalGeo2} position={[0.6, 0.2, 0.2]} rotation={[0, 0, -0.3]} castShadow receiveShadow>
          <MeshTransmissionMaterial {...materialProps} color="#CBA3A1" resolution={256} />
        </mesh>

        {/* Side crystal 2 (Smoky/Burgundy tint) */}
        <mesh geometry={crystalGeo3} position={[-0.5, 0.1, 0.4]} rotation={[0.2, 0, 0.4]} castShadow receiveShadow>
          <MeshTransmissionMaterial {...materialProps} color="#5C2C35" resolution={256} />
        </mesh>
        
        {/* Side crystal 3 (Champagne Gold tint) */}
        <mesh geometry={crystalGeo3} position={[0.2, 0.1, -0.6]} rotation={[-0.4, 0.5, 0.1]} castShadow receiveShadow>
          <MeshTransmissionMaterial {...materialProps} color="#C8A97E" resolution={256} />
        </mesh>
      </group>
    </Float>
  );
}

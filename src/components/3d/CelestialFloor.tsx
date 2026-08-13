'use client';

import { useRef } from 'react';
import { useFrame, Canvas } from '@react-three/fiber';
import { Ring } from '@react-three/drei';
import * as THREE from 'three';

function CelestialFloorInner() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Extremely slow rotation (e.g. 60 seconds per rotation)
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef} rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -10, -20]}>
      {/* Outer Ring */}
      <Ring args={[28, 28.1, 128]}>
        <meshBasicMaterial color="#C7A66A" transparent opacity={0.15} side={THREE.DoubleSide} />
      </Ring>
      
      {/* Inner Ring */}
      <Ring args={[26, 26.05, 128]}>
        <meshBasicMaterial color="#C7A66A" transparent opacity={0.08} side={THREE.DoubleSide} />
      </Ring>
      
      {/* Dashed Orbit lines (created procedurally with simple rings and opacity) */}
      <Ring args={[24, 24.1, 64]}>
        <meshBasicMaterial color="#E5D4AE" transparent opacity={0.05} side={THREE.DoubleSide} wireframe />
      </Ring>
      
      <Ring args={[20, 20.02, 128]}>
        <meshBasicMaterial color="#C7A66A" transparent opacity={0.1} side={THREE.DoubleSide} />
      </Ring>
    </group>
  );
}

export function CelestialFloor() {
  return (
    <Canvas camera={{ position: [0, 5, 20], fov: 45 }}>
      <CelestialFloorInner />
    </Canvas>
  );
}

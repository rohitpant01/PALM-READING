'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Sparkles, Ring, Sphere, Torus, Cone } from '@react-three/drei';
import * as THREE from 'three';

interface Service3DObjectProps {
  type: string;
}

export function Service3DObject({ type }: Service3DObjectProps) {
  if (type === 'tarot-reading') return <TarotObject />;
  if (type === 'audio-reading') return <AudioObject />;
  if (type === 'video-reading') return <VideoObject />;
  return <InPersonObject />;
}

function TarotObject() {
  const cardRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (cardRef.current) {
      cardRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      cardRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={cardRef} castShadow>
        <boxGeometry args={[2.5, 4, 0.1]} />
        <MeshTransmissionMaterial 
          backside 
          thickness={0.5} 
          roughness={0.1} 
          transmission={0.9} 
          ior={1.5} 
          chromaticAberration={0.05} 
          color="#fefce8"
        />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.2, 3.7]} />
          <meshStandardMaterial color="#C7A66A" metalness={0.8} roughness={0.2} />
        </mesh>
      </mesh>
      <Sparkles count={30} scale={5} size={2} speed={0.4} color="#C7A66A" />
    </Float>
  );
}

function AudioObject() {
  const ringsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.children.forEach((ring, i) => {
        const scale = 1 + (Math.sin(state.clock.elapsedTime * 2 + i) + 1) * 0.2;
        ring.scale.set(scale, scale, scale);
        ((ring as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.5 - (scale - 1);
      });
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      {/* Crescent Moon */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[1.5, 0.4, 16, 100, Math.PI * 1.5]} />
        <meshStandardMaterial color="#fefce8" metalness={0.2} roughness={0.1} emissive="#fefce8" emissiveIntensity={0.2} />
      </mesh>
      
      {/* Sound Waves */}
      <group ref={ringsRef} rotation={[Math.PI / 2, 0, 0]}>
        <Ring args={[2, 2.05, 64]}>
          <meshBasicMaterial color="#C7A66A" transparent opacity={0.5} side={THREE.DoubleSide} />
        </Ring>
        <Ring args={[2.5, 2.55, 64]}>
          <meshBasicMaterial color="#C7A66A" transparent opacity={0.3} side={THREE.DoubleSide} />
        </Ring>
        <Ring args={[3, 3.05, 64]}>
          <meshBasicMaterial color="#C7A66A" transparent opacity={0.1} side={THREE.DoubleSide} />
        </Ring>
      </group>
    </Float>
  );
}

function VideoObject() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.2 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
      {/* Glass Sphere */}
      <Sphere args={[1.5, 64, 64]}>
        <MeshTransmissionMaterial 
          backside 
          thickness={1.5} 
          roughness={0.1} 
          transmission={1} 
          ior={1.2} 
          color="#ffffff"
          clearcoat={1}
        />
      </Sphere>
      
      {/* Inner Galaxy */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#C7A66A" transparent opacity={0.8} />
      </points>
      <pointLight position={[0, 0, 0]} color="#C7A66A" intensity={2} distance={3} />
    </Float>
  );
}

function InPersonObject() {
  const ringRef = useRef<THREE.Mesh>(null);
  const pyramidRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2 + Math.PI / 2;
    }
    if (pyramidRef.current) {
      pyramidRef.current.rotation.y = -state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      {/* Outer Zodiac Ring */}
      <Torus ref={ringRef} args={[1.8, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#C7A66A" metalness={0.9} roughness={0.1} emissive="#C7A66A" emissiveIntensity={0.5} />
      </Torus>
      
      {/* Inner Pedestal / Altar */}
      <Cone ref={pyramidRef} args={[1, 1.5, 4]} position={[0, 0, 0]}>
        <MeshTransmissionMaterial 
          backside 
          thickness={0.8} 
          roughness={0.2} 
          transmission={0.9} 
          ior={1.5} 
          color="#fefce8"
        />
      </Cone>
      
      <Sparkles count={20} scale={4} size={3} speed={0.2} color="#ffffff" opacity={0.5} />
    </Float>
  );
}

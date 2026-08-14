"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { 
  Float, 
  Sparkles, 
  Stars,
  Torus,
  Sphere,
  Edges,
} from "@react-three/drei";
import * as THREE from "three";

// --- Materials ---
const antiqueGoldMaterial = new THREE.MeshStandardMaterial({
  color: "#C7A66A",
  metalness: 0.8,
  roughness: 0.3,
});

const stoneMoonMaterial = new THREE.MeshStandardMaterial({
  color: "#E5DED0",
  roughness: 0.9,
  metalness: 0.1,
  bumpScale: 0.05,
});

const palePlanetMaterial = new THREE.MeshPhysicalMaterial({
  color: "#FCFBF7",
  roughness: 0.2,
  metalness: 0.1,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
});

const burgundyPlanetMaterial = new THREE.MeshStandardMaterial({
  color: "#5C2C35",
  roughness: 0.7,
  metalness: 0.2,
});

// --- Components ---

function OrbitingPlanet({ 
  radius, 
  speed, 
  size, 
  material, 
  yOffset = 0,
  startAngle = 0 
}: { 
  radius: number, 
  speed: number, 
  size: number, 
  material: THREE.Material,
  yOffset?: number,
  startAngle?: number
}) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime * speed + startAngle;
      ref.current.position.x = Math.cos(time) * radius;
      ref.current.position.z = Math.sin(time) * radius;
      ref.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={ref} material={material} position={[0, yOffset, 0]} castShadow receiveShadow>
      <sphereGeometry args={[size, 32, 32]} />
    </mesh>
  );
}

function ZodiacTokens({ radius }: { radius: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current) groupRef.current.rotation.y += 0.0005;
  });

  // 12 points for zodiac
  const tokens = Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    return { pos: [x, 0, z] as [number, number, number], angle };
  });

  return (
    <group ref={groupRef}>
      {tokens.map((t, i) => (
        <mesh key={i} position={t.pos} rotation={[Math.PI / 2, 0, -t.angle]} material={antiqueGoldMaterial}>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
          <Edges color="#FCFBF7" scale={1.05} opacity={0.3} transparent />
        </mesh>
      ))}
    </group>
  );
}

function CelestialOrrery() {
  const orreryRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  
  const { mouse, viewport } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += 0.001;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= 0.0008;
    if (ring3Ref.current) ring3Ref.current.rotation.y += 0.0005;

    // Mouse parallax - smooth interpolation
    if (orreryRef.current) {
      targetRotation.current.x = (mouse.y * 0.1);
      targetRotation.current.y = (mouse.x * 0.1);
      
      orreryRef.current.rotation.x += (targetRotation.current.x - orreryRef.current.rotation.x) * 0.05;
      orreryRef.current.rotation.y += (targetRotation.current.y - orreryRef.current.rotation.y) * 0.05;
    }
  });

  const isMobile = viewport.width < 5;
  const orreryPosition = isMobile ? [0, 2, -7] : [4, 0, -5];
  const orreryScale = isMobile ? 0.6 : 1;

  return (
    <group ref={orreryRef} position={orreryPosition as [number, number, number]} scale={orreryScale}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        
        {/* Central Object (The Sun / Moon focus) */}
        <mesh material={antiqueGoldMaterial} castShadow receiveShadow>
          <sphereGeometry args={[1.5, 64, 64]} />
        </mesh>

        {/* Thin Metallic Orbital Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4, 0.015, 16, 100]} />
          <meshStandardMaterial color="#C7A66A" metalness={0.9} roughness={0.2} />
        </mesh>
        
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[7, 0.015, 16, 100]} />
          <meshStandardMaterial color="#C7A66A" metalness={0.9} roughness={0.2} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0, 0, 0]}>
          <torusGeometry args={[10, 0.02, 16, 120]} />
          <meshStandardMaterial color="#8C8376" metalness={0.5} roughness={0.5} transparent opacity={0.5} />
        </mesh>

        {/* Orbiting Miniature Planets */}
        <OrbitingPlanet radius={4} speed={0.2} size={0.3} material={stoneMoonMaterial} />
        <OrbitingPlanet radius={7} speed={-0.1} size={0.5} material={palePlanetMaterial} yOffset={0.5} startAngle={Math.PI} />
        <OrbitingPlanet radius={10} speed={0.05} size={0.8} material={burgundyPlanetMaterial} startAngle={Math.PI / 2} />

        {/* Zodiac Tokens on outer ring */}
        <ZodiacTokens radius={10} />
      </Float>
    </group>
  );
}

// --- Main Scene ---

export function ImmersiveHeroScene() {
  const { mouse, camera } = useThree();
  const [mounted, setMounted] = useState(false);
  const cameraTarget = useRef(new THREE.Vector3(0, 0, 0));
  
  useEffect(() => {
    setMounted(true);
  }, []);

  useFrame(() => {
    // Subtle camera parallax
    cameraTarget.current.x = mouse.x * 1.5;
    cameraTarget.current.y = mouse.y * 1.5;
    
    camera.position.x += (cameraTarget.current.x - camera.position.x) * 0.02;
    camera.position.y += (cameraTarget.current.y - camera.position.y) * 0.02;
  });

  if (!mounted) return null;

  return (
    <Suspense fallback={null}>
      {/* Cinematic Warm Lighting */}
      <ambientLight intensity={0.5} color="#FAF9F6" />
      <directionalLight position={[10, 15, 10]} intensity={1.5} color="#FCFBF7" castShadow />
      <directionalLight position={[-10, -5, -10]} intensity={0.8} color="#C7A66A" />
      <pointLight position={[4, 0, -5]} intensity={1.5} color="#C7A66A" distance={20} />
      
      {/* Atmospherics */}
      <fog attach="fog" args={["#FAF9F6", 10, 30]} />
      <Sparkles count={150} scale={25} size={1} speed={0.1} opacity={0.2} color="#C7A66A" />
      <Stars radius={15} depth={10} count={500} factor={2} saturation={0} fade speed={0.3} />
      
      <CelestialOrrery />
    </Suspense>
  );
}

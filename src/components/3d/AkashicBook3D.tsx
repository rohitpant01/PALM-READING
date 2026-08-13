"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Text, Edges } from "@react-three/drei";
import * as THREE from "three";

// Simulated ancient Sanskrit/Hindi manuscript text (Vedic Astrology Shlokas)
const sanskritText = `
ॐ भूर्भुवः स्वः
तत्सवितुर्वरेण्यं
भर्गो देवस्य धीमहि
धियो यो नः प्रचोदयात्॥

ग्रहाणां चरितं स्वप्नो 
निमित्तानि उपश्रुतिः। 
तेषां फलविपाकेन 
कालज्ञानं विधीयते॥

यथा शिखा मयूराणां 
नागानां मणयो यथा।
तद्वद्वेदांगशास्त्राणां 
गणितं मूर्धनि स्थितम्॥
`;

function ManuscriptPage({ isBack = false }: { isBack?: boolean }) {
  return (
    <group rotation={[0, isBack ? Math.PI : 0, 0]} position={[0, 0, isBack ? -0.01 : 0.01]}>
      {/* Decorative Manuscript Border */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[2.4, 3.4]} />
        <meshBasicMaterial color="#C7A66A" wireframe opacity={0.3} transparent />
      </mesh>
      
      {/* Inner Decorative Box */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[2.3, 3.3]} />
        <meshBasicMaterial color="#8A3A3A" wireframe opacity={0.2} transparent />
      </mesh>

      {/* Central Mandala / Sun Symbol */}
      <mesh position={[0, 0, 0.002]}>
        <torusGeometry args={[0.3, 0.02, 16, 32]} />
        <meshBasicMaterial color="#8A3A3A" opacity={0.4} transparent />
      </mesh>
      <mesh position={[0, 0, 0.002]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.4, 0.4, 0.001]} />
        <meshBasicMaterial color="#C7A66A" opacity={0.3} transparent wireframe />
      </mesh>

      {/* Text Block Top */}
      <Text
        position={[0, 0.9, 0.005]}
        fontSize={0.14}
        color="#4A2511"
        maxWidth={2.0}
        lineHeight={1.6}
        textAlign="center"
        fillOpacity={0.85}
        anchorX="center"
        anchorY="middle"
      >
        {`ॐ भूर्भुवः स्वः\nतत्सवितुर्वरेण्यं`}
      </Text>

      {/* Text Block Bottom */}
      <Text
        position={[0, -0.9, 0.005]}
        fontSize={0.12}
        color="#4A2511"
        maxWidth={2.0}
        lineHeight={1.8}
        textAlign="center"
        fillOpacity={0.85}
        anchorX="center"
        anchorY="middle"
      >
        {`ग्रहाणां चरितं स्वप्नो\nनिमित्तानि उपश्रुतिः।\nतेषां फलविपाकेन\nकालज्ञानं विधीयते॥`}
      </Text>
    </group>
  );
}

// Single animated page component
function TurningPage({ index, totalPages }: { index: number, totalPages: number }) {
  const pageRef = useRef<THREE.Group>(null);
  
  // The page material (parchment/old paper)
  const pageMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#E8DCC4", // Aged parchment color
    roughness: 1,
    metalness: 0.05,
    side: THREE.DoubleSide
  }), []);

  const edgeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#C7A66A",
    roughness: 0.4,
    metalness: 0.6,
  }), []);

  useFrame((state) => {
    if (!pageRef.current) return;
    
    // Slow, continuous automatic page turning
    const time = state.clock.elapsedTime * 0.25; 
    const phase = (time + (index / totalPages) * Math.PI * 2) % (Math.PI * 2);
    
    let angle = 0;
    if (phase < Math.PI) {
      const progress = 0.5 - Math.cos(phase) * 0.5;
      angle = -progress * Math.PI * 0.98;
    } else {
      angle = 0; 
    }
    
    const lift = Math.sin(Math.abs(angle)) * 0.4;
    
    pageRef.current.rotation.y = angle;
    pageRef.current.position.y = lift;
  });

  return (
    <group ref={pageRef} position={[0, index * 0.015, 0]}>
      <group position={[1.35, 0, 0]}>
        <mesh material={pageMaterial} castShadow receiveShadow>
          <boxGeometry args={[2.7, 3.8, 0.01]} />
        </mesh>
        
        {/* Manuscript content front (Right Side) */}
        <ManuscriptPage isBack={false} />
        
        {/* Manuscript content back (Left Side) */}
        <ManuscriptPage isBack={true} />

        {/* Gold edge */}
        <mesh material={edgeMaterial} position={[1.34, 0, 0]}>
          <boxGeometry args={[0.02, 3.8, 0.012]} />
        </mesh>
      </group>
    </group>
  );
}

export function AkashicBook3D() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  // Materials
  const antiqueLeather = new THREE.MeshStandardMaterial({
    color: "#3A1A20", // Very dark ancient burgundy leather
    roughness: 0.9,
    metalness: 0.1,
    bumpScale: 0.05,
  });

  const antiqueGold = new THREE.MeshStandardMaterial({
    color: "#B38B4D", // Aged darker gold
    roughness: 0.5,
    metalness: 0.7,
  });

  const paperBlockMaterial = new THREE.MeshStandardMaterial({
    color: "#D4C5A9", // Darker aged paper block
    roughness: 1,
  });

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 - 0.2;
      targetRotation.current.x = mouse.y * 0.15;
      targetRotation.current.y = mouse.x * 0.15;
      
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }
  });

  const numPages = 6;

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} color="#FCFBF7" castShadow />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#C7A66A" />

      <group ref={groupRef} rotation={[-0.2, -0.4, 0]} scale={0.7}>
        
        {/* Book Spine */}
        <mesh position={[0, 0, -0.2]} material={antiqueLeather} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 4.2, 32, 1, false, Math.PI, Math.PI]} />
        </mesh>
        
        {/* Spine Gold Ribs */}
        {[-1.5, -0.5, 0.5, 1.5].map((y, i) => (
          <mesh key={i} position={[0, y, -0.22]} material={antiqueGold} castShadow>
            <cylinderGeometry args={[0.32, 0.32, 0.1, 32, 1, false, Math.PI, Math.PI]} />
          </mesh>
        ))}

        {/* Left Cover */}
        <group position={[-0.1, 0, -0.2]} rotation={[0, -Math.PI * 0.98, 0]}>
          <mesh position={[1.5, 0, 0]} material={antiqueLeather} castShadow receiveShadow>
            <boxGeometry args={[3.2, 4.2, 0.1]} />
            <mesh position={[0, 0, 0.06]} material={antiqueGold}>
              <boxGeometry args={[2.8, 3.8, 0.02]} />
            </mesh>
            <mesh position={[0, 0, 0.07]} material={antiqueLeather}>
              <boxGeometry args={[2.7, 3.7, 0.02]} />
            </mesh>
          </mesh>
        </group>

        {/* Right Cover */}
        <group position={[0.1, 0, -0.2]} rotation={[0, 0, 0]}>
          <mesh position={[1.5, 0, 0]} material={antiqueLeather} castShadow receiveShadow>
            <boxGeometry args={[3.2, 4.2, 0.1]} />
            <mesh position={[0, 0, 0.06]} material={antiqueGold}>
              <boxGeometry args={[2.8, 3.8, 0.02]} />
            </mesh>
            <mesh position={[0, 0, 0.07]} material={antiqueLeather}>
              <boxGeometry args={[2.7, 3.7, 0.02]} />
            </mesh>
          </mesh>
        </group>

        {/* Static Left Pages Block */}
        <mesh position={[-1.4, 0.05, 0]} material={paperBlockMaterial} castShadow receiveShadow>
          <boxGeometry args={[2.7, 3.9, 0.1]} />
          <group position={[0, 0, 0.051]}>
             <ManuscriptPage isBack={false} />
          </group>
        </mesh>

        {/* Static Right Pages Block */}
        <mesh position={[1.4, 0.05, 0]} material={paperBlockMaterial} castShadow receiveShadow>
          <boxGeometry args={[2.7, 3.9, 0.1]} />
          <group position={[0, 0, 0.051]}>
             <ManuscriptPage isBack={false} />
          </group>
        </mesh>

        {/* Animated Turning Pages */}
        {Array.from({ length: numPages }).map((_, i) => (
          <TurningPage key={i} index={i} totalPages={numPages} />
        ))}

        {/* Magical Sparkles */}
        <group position={[0, 0.5, 0.5]}>
          <pointLight color="#C7A66A" intensity={1} distance={4} />
          <Sparkles count={30} scale={[4, 2, 2]} size={2} speed={0.2} opacity={0.4} color="#C7A66A" />
        </group>

      </group>
    </Float>
  );
}

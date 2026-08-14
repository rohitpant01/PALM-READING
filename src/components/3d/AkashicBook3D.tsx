"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Text, Edges } from "@react-three/drei";
import * as THREE from "three";

const shlokas = [
  {
    title: "१. गायत्री मन्त्र",
    text: "ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं\nभर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥"
  },
  {
    title: "२. कर्मयोग",
    text: "कर्मण्येवाधिकारस्ते\nमा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूः\nमा ते सङ्गोऽस्त्वकर्मणि ॥"
  },
  {
    title: "३. आत्मज्ञान",
    text: "न जायते म्रियते वा कदाचित्\nनायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे ॥"
  },
  {
    title: "४. शान्ति मन्त्र",
    text: "ॐ सर्वे भवन्तु सुखिनः\nसर्वे सन्तु निरामयाः ।\nसर्वे भद्राणि पश्यन्तु\nमा कश्चिद्दुःखभाग्भवेत् ॥"
  },
  {
    title: "५. दिव्य प्रकाश",
    text: "असतो मा सद्गमय ।\nतमसो मा ज्योतिर्गमय ।\nमृत्योर्मामृतं गमय ॥"
  },
  {
    title: "६. आत्मा और ब्रह्म",
    text: "अहं ब्रह्मास्मि ।"
  },
  {
    title: "७. पूर्णता मन्त्र",
    text: "ॐ पूर्णमदः पूर्णमिदं\nपूर्णात् पूर्णमुदच्यते ।\nपूर्णस्य पूर्णमादाय\nपूर्णमेवावशिष्यते ॥"
  },
  {
    title: "८. ज्ञान का प्रकाश",
    text: "विद्यां चाविद्यां च\nयस्तद्वेदोभयं सह ।\nअविद्यया मृत्युं तीर्त्वा\nविद्ययाऽमृतमश्नुते ॥"
  },
  {
    title: "९. मंगल मन्त्र",
    text: "सर्वमङ्गलमाङ्गल्ये\nशिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि\nनारायणि नमोऽस्तु ते ॥"
  },
  {
    title: "१०. आन्तरिक शान्ति",
    text: "ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः\nपृथिवी शान्तिरापः शान्तिः ।\nओषधयः शान्तिर्वनस्पतयः शान्तिः\nविश्वे देवाः शान्तिर्ब्रह्म शान्तिः ।\nसर्वं शान्तिः शान्तिरेव शान्तिः\nसा मा शान्तिरेधि ॥"
  }
];

function ManuscriptPage({ isBack = false, shlokaIndex = 0 }: { isBack?: boolean, shlokaIndex?: number }) {
  const shloka = shlokas[shlokaIndex % shlokas.length];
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
        font="https://fonts.gstatic.com/s/notoserifdevanagari/v34/x3dYcl3IZKmUqiMk48ZHXJ5jwU-DZGRSaQ4Hh2dGyFzPLcQPVbnRNeFsw0xRWb6uxTA-ow-H.ttf"
      >
        {shloka.title}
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
        font="https://fonts.gstatic.com/s/notoserifdevanagari/v34/x3dYcl3IZKmUqiMk48ZHXJ5jwU-DZGRSaQ4Hh2dGyFzPLcQPVbnRNeFsw0xRWb6uxTA-ow-H.ttf"
      >
        {shloka.text}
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
        <ManuscriptPage isBack={false} shlokaIndex={(index * 2) % 10} />
        
        {/* Manuscript content back (Left Side) */}
        <ManuscriptPage isBack={true} shlokaIndex={(index * 2 + 1) % 10} />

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
  const { mouse, viewport } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 - 0.2;
      targetRotation.current.x = mouse.y * 0.15;
      targetRotation.current.y = mouse.x * 0.15;
      
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }
  });

  // Materials
  const antiqueLeather = new THREE.MeshStandardMaterial({
    color: "#5C2C35", // Deep Burgundy
    roughness: 0.8,
    metalness: 0.1,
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

  const goldLeaf = new THREE.MeshStandardMaterial({
    color: "#C7A66A", // Antique Gold
    metalness: 0.9,
    roughness: 0.3,
  });

  const parchment = new THREE.MeshStandardMaterial({
    color: "#E5DFD3", // Aged paper
    roughness: 0.9,
    metalness: 0.05,
  });

  const numPages = 6;

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} color="#FCFBF7" castShadow />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#C7A66A" />

      <group ref={groupRef} rotation={[-0.2, -0.4, 0]} scale={(viewport.width < 4) ? 0.35 : 0.7}>
        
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

        <mesh position={[-1.4, 0.05, 0]} material={paperBlockMaterial} castShadow receiveShadow>
          <boxGeometry args={[2.7, 3.9, 0.1]} />
          <group position={[0, 0, 0.051]}>
             <ManuscriptPage isBack={false} shlokaIndex={8} />
          </group>
        </mesh>

        {/* Static Right Pages Block */}
        <mesh position={[1.4, 0.05, 0]} material={paperBlockMaterial} castShadow receiveShadow>
          <boxGeometry args={[2.7, 3.9, 0.1]} />
          <group position={[0, 0, 0.051]}>
             <ManuscriptPage isBack={false} shlokaIndex={9} />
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

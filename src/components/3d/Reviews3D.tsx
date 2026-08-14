"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Float, Icosahedron, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { Review } from "@/app/actions/reviews";
import { motion, AnimatePresence } from "framer-motion";
import { User, CheckCircle2 } from "lucide-react";

// Beautiful 3D-like SVG Star
const GoldStar = ({ filled }: { filled: boolean }) => (
  <svg 
    width="20" height="20" viewBox="0 0 24 24" 
    fill={filled ? "url(#gold-gradient)" : "transparent"} 
    stroke={filled ? "none" : "#D4C5A9"}
    strokeWidth="1.5"
    className="drop-shadow-sm transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
    style={{ filter: filled ? "drop-shadow(0px 2px 4px rgba(199, 169, 104, 0.3))" : "none" }}
  >
    <defs>
      <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F9E5B5" />
        <stop offset="50%" stopColor="#C7A968" />
        <stop offset="100%" stopColor="#8A7342" />
      </linearGradient>
    </defs>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

function CelestialParticles() {
  const count = 150;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.05;
      ref.current.rotation.x -= delta * 0.02;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#C7A968" size={0.05} sizeAttenuation={true} depthWrite={false} opacity={0.4} />
    </Points>
  );
}

export function Reviews3D({ reviews }: { reviews: Review[] }) {
  const { viewport } = useThree();
  const [index, setIndex] = useState(0);
  const groupRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);

  // Auto-advance
  useEffect(() => {
    if (!reviews || reviews.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [reviews]);

  // Parallax based on mouse
  useFrame((state, delta) => {
    // Smoothly interpolate group rotation towards mouse position
    const targetX = (state.pointer.y * Math.PI) / 10;
    const targetY = (state.pointer.x * Math.PI) / 10;
    
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    }
    
    // Counter-rotate the crystal for deep parallax
    if (crystalRef.current) {
      crystalRef.current.rotation.x -= delta * 0.1;
      crystalRef.current.rotation.y -= delta * 0.15;
      
      crystalRef.current.position.x = THREE.MathUtils.lerp(crystalRef.current.position.x, -state.pointer.x * 1.5, 0.05);
      crystalRef.current.position.y = THREE.MathUtils.lerp(crystalRef.current.position.y, -state.pointer.y * 1.5, 0.05);
    }
  });

  if (!reviews || reviews.length === 0) return null;

  const isMobile = viewport.width < 4;

  const prevIndex = (index - 1 + reviews.length) % reviews.length;
  const nextIndex = (index + 1) % reviews.length;

  const currentReview = reviews[index];
  const prevReview = reviews[prevIndex];
  const nextReview = reviews[nextIndex];

  return (
    <>
      <CelestialParticles />

      {/* Floating Background Crystal */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Icosahedron ref={crystalRef} args={[isMobile ? 2 : 3.5, 0]} position={[0, 0, -4]}>
          <meshPhysicalMaterial 
            color="#FFFCF6"
            metalness={0.1}
            roughness={0.1}
            transmission={0.95}
            thickness={2}
            transparent
            opacity={0.15}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Icosahedron>
      </Float>

      <group ref={groupRef}>
        {/* Previous Card */}
        <Html transform position={[0, 3.5, -2]} rotation={[0.1, 0, 0]} zIndexRange={[10, 0]}>
          <div className="w-[300px] p-6 rounded-[32px] bg-[#FFFCF6]/40 backdrop-blur-[10px] border border-[#C7A968]/10 opacity-40 scale-90 blur-[2px] pointer-events-none">
            <h4 className="font-serif text-lg text-[#292621] opacity-70 text-center">{prevReview.name}</h4>
          </div>
        </Html>

        {/* Current Card */}
        <Html transform position={[0, 0, 0]} distanceFactor={isMobile ? 12 : 14} zIndexRange={[100, 0]}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview.id}
              initial={{ opacity: 0, y: 30, scale: 0.9, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.9, rotateX: -10 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="w-[320px] sm:w-[400px] p-8 sm:p-10 rounded-[36px] bg-[#FFFCF6]/85 backdrop-blur-[24px] border border-[#C7A968]/30 shadow-[0_20px_40px_-10px_rgba(41,38,33,0.1),inset_0_1px_0_rgba(255,255,255,0.6)] flex flex-col gap-6"
            >
              <div className="flex justify-between items-center">
                <h4 className="font-serif text-2xl text-[#292621] font-medium">{currentReview.name}</h4>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <GoldStar key={idx} filled={idx < currentReview.rating} />
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <span className="absolute -top-4 -left-2 text-4xl text-[#C7A968] opacity-20 font-serif">"</span>
                <p className="text-[#292621]/80 font-light leading-relaxed text-[15px] sm:text-[16px] italic z-10 relative">
                  {currentReview.comment}
                </p>
              </div>

              <div className="pt-6 mt-2 border-t border-[#C7A968]/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F8F5EE] border border-[#C7A968]/30 flex items-center justify-center overflow-hidden shadow-inner">
                  <User className="w-5 h-5 text-[#C7A968]/70" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-[#292621]">{currentReview.name}</span>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#C7A968]" />
                    <span className="text-xs text-[#292621]/60">Verified Client · India</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Html>

        {/* Next Card */}
        <Html transform position={[0, -3.5, -2]} rotation={[-0.1, 0, 0]} zIndexRange={[10, 0]}>
          <div className="w-[300px] p-6 rounded-[32px] bg-[#FFFCF6]/40 backdrop-blur-[10px] border border-[#C7A968]/10 opacity-40 scale-90 blur-[2px] pointer-events-none">
            <h4 className="font-serif text-lg text-[#292621] opacity-70 text-center">{nextReview.name}</h4>
          </div>
        </Html>
      </group>
    </>
  );
}

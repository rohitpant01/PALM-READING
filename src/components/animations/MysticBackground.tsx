"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Sparkles, Stars, Plane } from "@react-three/drei";
import { Suspense } from "react";

export function MysticBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#FCFBF7]">
      {/* Soft gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(199,166,106,0.1)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(41,39,36,0.05)_0%,transparent_50%)]" />

      {/* Very subtle celestial geometry (CSS based) */}
      <div className="absolute -left-[20%] top-1/2 -translate-y-1/2 w-[80vh] h-[80vh] rounded-full border border-[#C7A66A]/10 mix-blend-multiply opacity-50" />
      <div className="absolute -left-[10%] top-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full border border-[#C7A66A]/10 mix-blend-multiply opacity-50" />
      
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
          <ambientLight intensity={1.5} color="#FCFBF7" />
          <directionalLight position={[5, 5, 5]} intensity={2} color="#C7A66A" />
          <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#292724" />

          <Suspense fallback={null}>
            {/* Background dust particles */}
            <Sparkles count={150} scale={15} size={2} speed={0.2} opacity={0.1} color="#C7A66A" />
            
            {/* Celestial sphere (representing moon/sun) on the far left */}
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1} position={[-8, 0, -2]}>
              <Sphere args={[3, 64, 64]}>
                <MeshDistortMaterial
                  color="#FCFBF7"
                  envMapIntensity={0.5}
                  clearcoat={1}
                  clearcoatRoughness={0.2}
                  metalness={0.1}
                  roughness={0.8}
                  distort={0.2}
                  speed={1.5}
                  transparent
                  opacity={0.6}
                />
              </Sphere>
            </Float>

            {/* Subtle floating card representations */}
            <Float speed={1} rotationIntensity={0.8} floatIntensity={1.5} position={[-6, 1, -1]}>
              <Plane args={[2.5, 4]} rotation={[0, 0.4, -0.2]}>
                <meshStandardMaterial color="#FCFBF7" transparent opacity={0.3} metalness={0.1} roughness={0.4} />
              </Plane>
            </Float>
            <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1} position={[-5, -1.5, 0]}>
              <Plane args={[2, 3.5]} rotation={[-0.1, -0.3, 0.1]}>
                <meshStandardMaterial color="#E5DED0" transparent opacity={0.2} metalness={0.2} roughness={0.5} />
              </Plane>
            </Float>
          </Suspense>
        </Canvas>
      </div>
      
      {/* Foreground blur overlay for softness */}
      <div className="absolute inset-0 backdrop-blur-[2px] pointer-events-none" />
    </div>
  );
}

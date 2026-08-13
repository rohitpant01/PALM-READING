'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, ReactNode } from 'react';
import { Environment, Preload } from '@react-three/drei';

interface SceneWrapperProps {
  children: ReactNode;
  className?: string;
  environment?: 'city' | 'sunset' | 'dawn' | 'night' | 'warehouse' | 'forest' | 'apartment' | 'studio' | 'city' | 'park' | 'lobby';
}

export function SceneWrapper({ children, className = "w-full h-full", environment = "studio" }: SceneWrapperProps) {
  // We can add global reduced-motion checks here if needed,
  // but typically we pass a flag to child components or they use useReducedMotion from framer-motion
  
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]} // limit device pixel ratio for performance
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      >
        <Suspense fallback={null}>
          <Environment preset={environment} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#F5F0E6" />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#C8A97E" />
          
          {children}
          
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

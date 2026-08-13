'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Props {
  src: string;
  alt: string;
}

export function InteractiveCrystalImage({ src, alt }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for mouse tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smooth, physical feeling
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

  // Transform coordinates to 3D rotation angles
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  
  // Parallax effects for the image and reflections
  const imageX = useTransform(mouseXSpring, [-0.5, 0.5], ["-5%", "5%"]);
  const imageY = useTransform(mouseYSpring, [-0.5, 0.5], ["-5%", "5%"]);
  const reflectionX = useTransform(mouseXSpring, [-0.5, 0.5], ["10%", "-10%"]);
  const reflectionY = useTransform(mouseYSpring, [-0.5, 0.5], ["10%", "-10%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate mouse position relative to center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className="relative w-full aspect-[4/5] perspective-[1000px] z-20 group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full h-full relative cursor-crosshair"
      >
        {/* Dynamic Glow Behind the Card */}
        <motion.div 
          className="absolute -inset-10 bg-primary/30 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ 
            transform: "translateZ(-80px)",
            x: useTransform(mouseXSpring, [-0.5, 0.5], ["-20%", "20%"]),
            y: useTransform(mouseYSpring, [-0.5, 0.5], ["-20%", "20%"])
          }}
        />
        
        {/* Main 3D Card */}
        <div className="absolute inset-0 rounded-[2rem] overflow-hidden border border-white/10 dark:border-white/5 bg-card shadow-[0_20px_50px_rgba(0,0,0,0.3)] group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-shadow duration-500">
          
          {/* Continuous Floating Animation inside the tilted card */}
          <motion.div
            animate={{ y: ['-2%', '2%', '-2%'] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="w-full h-full relative scale-110"
            style={{ x: imageX, y: imageY }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            
            {/* Edge Shadow Vignette (blends the harsh image edges into the card) */}
            <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.8)] z-10 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 z-10 pointer-events-none"></div>
          </motion.div>

          {/* 3D Glass Reflection Overlay */}
          <motion.div 
            className="absolute inset-0 z-20 pointer-events-none rounded-[2rem] mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              x: reflectionX,
              y: reflectionY,
              background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)'
            }}
          />
          
          {/* Linear Glare on Hover */}
          <div className="absolute inset-0 z-30 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-white to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform ease-in-out duration-1000" />
        </div>
      </motion.div>
    </div>
  );
}

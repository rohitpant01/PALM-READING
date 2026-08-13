'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Service3DObject } from '@/components/3d/Service3DObject';

interface InteractiveServiceCardProps {
  service: any;
  index: number;
  featured?: boolean;
  raised?: boolean;
}

export function InteractiveServiceCard({ service, index, featured = false, raised = false }: InteractiveServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);
  const reflectionX = useTransform(mouseXSpring, [-0.5, 0.5], ["10%", "-10%"]);
  const reflectionY = useTransform(mouseYSpring, [-0.5, 0.5], ["10%", "-10%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const minPrice = Math.min(...(service.variants?.map((v: any) => v.current_price) || [0]));
  
  // Transform heights/margins based on asymmetry rules
  const baseMarginTop = raised ? 'mt-0 md:-mt-8' : 'mt-0';
  const scale = featured ? 'scale-100 md:scale-105' : 'scale-100';
  const zIndex = featured ? 'z-20' : 'z-10';

  return (
    <div 
      className={`relative w-full h-[450px] perspective-[1000px] group ${baseMarginTop} ${scale} ${zIndex}`}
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
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
        className="w-full h-full relative cursor-pointer"
      >
        {/* Dynamic Glow Behind the Card */}
        <motion.div 
          className="absolute -inset-8 bg-[#C7A66A]/20 blur-[60px] rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ transform: "translateZ(-40px)" }}
        />
        
        {/* 3D Object Canvas (Breaks out of card top) */}
        <div className="absolute -top-16 left-0 right-0 h-48 z-30 pointer-events-none">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#fefce8" />
            <Environment preset="studio" />
            <Service3DObject type={service.slug} />
          </Canvas>
        </div>

        {/* Main Card Body */}
        <div className="absolute inset-0 top-12 rounded-[2.5rem] overflow-hidden border border-[#E5DED0] bg-[#FCFBF7] shadow-[0_15px_40px_rgba(41,39,36,0.05)] group-hover:shadow-[0_25px_50px_rgba(199,166,106,0.15)] transition-shadow duration-500 flex flex-col p-8 pt-20">
          
          <h3 className="font-heading text-2xl font-semibold mb-3 text-[#292724]">{service.name}</h3>
          <p className="text-[#8C8376] flex-grow mb-8 font-light leading-relaxed">{service.short_description}</p>
          
          <div className="mt-auto pt-6 border-t border-[#E5DED0] flex flex-col gap-2">
            <span className="text-xs font-medium tracking-wider uppercase text-[#8C8376]">Starting at</span>
            <div className="flex items-center justify-between group-hover:-translate-y-1 transition-transform duration-500">
              <span className="text-xl font-serif text-[#C7A66A]">₹{minPrice} <span className="text-sm text-[#8C8376] font-sans">per reading</span></span>
              
              <Link href={`/services/${service.slug}`} className="flex items-center gap-2 text-sm font-medium text-[#292724] hover:text-[#C7A66A] transition-colors">
                Explore 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-[#C7A66A] transition-all" />
              </Link>
            </div>
          </div>

          {/* 3D Glass Reflection Overlay */}
          <motion.div 
            className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              x: reflectionX,
              y: reflectionY,
              background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 60%)'
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

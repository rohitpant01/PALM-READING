'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export function GlobalBackground() {
  const { scrollY } = useScroll();
  
  // Parallax effects for the background images
  const y1 = useTransform(scrollY, [0, 2000], [0, -100]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -200]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#F5F1E8]">
      {/* 
        Image 1: Tarot Hands (Top Half Focus)
        We use mix-blend-multiply and low opacity so it acts as a subtle texture 
        over the ivory background, maintaining high text readability.
      */}
      <motion.div style={{ y: y1 }} className="absolute -top-[10%] left-0 right-0 h-[120vh] opacity-[0.06] mix-blend-multiply">
        <Image 
          src="/images/backgrounds/tarot-hands.jpg"
          alt="Mystic Background"
          fill
          className="object-cover object-top"
          priority
        />
      </motion.div>

      {/* 
        Image 2: Celestial Map (Bottom Half Focus)
      */}
      <motion.div style={{ y: y2 }} className="absolute top-[50%] left-0 right-0 h-[150vh] opacity-[0.04] mix-blend-multiply">
        <Image 
          src="/images/backgrounds/celestial-map.jpg"
          alt="Celestial Background"
          fill
          className="object-cover object-bottom"
        />
      </motion.div>

      {/* Gradient overlays to smooth transitions and ensure text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F1E8]/50 via-transparent to-[#F5F1E8]/90"></div>
      
      {/* Subtle radial light in center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(252,251,247,0.4)_0%,transparent_100%)]"></div>
    </div>
  );
}

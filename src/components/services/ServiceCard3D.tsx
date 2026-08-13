'use client';

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';

interface ServiceCard3DProps {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  service_type: string;
  starting_price: number;
}

const getImageForService = (slug: string) => {
  if (slug.includes('tarot-chat-reading')) return { url: '/images/services/card_tarot_chat.jpg', isFullCard: true };
  if (slug.includes('tarot-video-call')) return { url: '/images/services/card_tarot_video.jpg', isFullCard: true };
  if (slug.includes('vedic-astrology-video-call')) return { url: '/images/services/card_vedic_video.jpg', isFullCard: true };
  if (slug.includes('akashic-record-reading')) return { url: '/images/services/card_akashic.jpg', isFullCard: true };
  if (slug.includes('seven-chakra-healing')) return { url: '/images/services/card_chakra.jpg', isFullCard: true };

  if (slug.includes('tarot')) return { url: '/images/services/tarot.jpg', isFullCard: false };
  if (slug.includes('astrology') || slug.includes('vedic')) return { url: '/images/services/astrology.jpg', isFullCard: false };
  if (slug.includes('akashic')) return { url: '/images/services/akashic.jpg', isFullCard: false };
  if (slug.includes('healing') || slug.includes('chakra')) return { url: '/images/services/healing.jpg', isFullCard: false };
  if (slug.includes('numerology')) return { url: '/images/services/numerology.jpg', isFullCard: false };
  return { url: '/images/services/default.jpg', isFullCard: false }; // Default
};

const getRomanNumeral = (index: number) => {
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  // We'll generate a pseudo-random index based on the string length to give each card a static numeral
  return numerals[index % numerals.length];
};

export const ServiceCard3D = ({ id, name, slug, short_description, service_type, starting_price }: ServiceCard3DProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const { url: imageUrl, isFullCard } = getImageForService(slug);
  const roman = getRomanNumeral(name.length);

  return (
    <Link href={`/services/${slug}`} className="block w-full aspect-[4/3] lg:aspect-[1.4]" style={{ perspective: "1000px" }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-[1.5rem] border border-[#C7A66A]/40 overflow-hidden group cursor-pointer shadow-xl shadow-black hover:shadow-2xl hover:shadow-[#C7A66A]/20 transition-all duration-700 bg-[#0A0A0A]"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        ></div>
        
        {!isFullCard && (
          <>
            {/* Dark Overlays */}
            <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-[#292724]/70 to-transparent"></div>
            
            {/* Inner Gold Border (Tarot style) */}
            <div className="absolute inset-3 border border-[#C7A66A]/40 rounded-[1rem] pointer-events-none z-10"></div>
            <div className="absolute inset-4 border border-[#C7A66A]/10 rounded-[0.8rem] pointer-events-none z-10"></div>
          </>
        )}

        {/* Shimmer Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br from-white via-transparent to-transparent z-20 pointer-events-none mix-blend-overlay transition-opacity duration-700"></div>

        {!isFullCard && (
          <>
            {/* Content */}
            <div 
              className="absolute inset-0 z-30 p-8 flex flex-col justify-between"
              style={{ transform: "translateZ(50px)" }}
            >
              {/* Top Row: Roman Numeral & Type */}
              <div className="flex justify-between items-center text-[#C7A66A]">
                <span className="font-serif text-lg tracking-widest">{roman}</span>
                <span className="text-xs uppercase tracking-[0.2em]">{service_type}</span>
              </div>

              {/* Bottom Area */}
              <div>
                <h2 className="font-heading text-3xl text-[#FCFBF7] mb-3 leading-tight drop-shadow-md">
                  {name}
                </h2>
                <p className="text-[#E5DED0] text-sm font-light leading-relaxed mb-6 line-clamp-3 opacity-90">
                  {short_description}
                </p>
                
                <div className="flex items-center justify-between border-t border-[#C7A66A]/30 pt-4">
                  <span className="text-xs text-[#8C8376] uppercase tracking-widest">Exchange</span>
                  <span className="text-[#C7A66A] font-medium tracking-wide">₹{starting_price}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </Link>
  );
};

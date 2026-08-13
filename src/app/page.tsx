import Link from "next/link";
import { Sparkles, ArrowRight, Moon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SceneWrapper } from "@/components/3d/SceneWrapper";
import { ImmersiveHeroScene } from "@/components/animations/ImmersiveHeroScene";
import { TarotCard3D } from "@/components/3d/TarotCard3D";
import { ZodiacWheel3D } from "@/components/3d/ZodiacWheel3D";
import { ChakraStones3D } from "@/components/3d/ChakraStones3D";
import { AkashicBook3D } from "@/components/3d/AkashicBook3D";
import { CrystalCluster } from "@/components/3d/CrystalCluster";
import { CelestialPortal3D } from "@/components/3d/CelestialPortal3D";
import { FadeIn } from "@/components/animations/FadeIn";

export const revalidate = 60;

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background relative selection:bg-[#C7A66A]/30 selection:text-[#292724]">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[100vh] overflow-hidden flex flex-col items-center justify-center text-center px-4">
        {/* Celestial Orrery 3D Background */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <SceneWrapper environment="studio">
             <ImmersiveHeroScene />
          </SceneWrapper>
        </div>
        
        {/* Floating Content */}
        <div className="z-10 max-w-4xl space-y-8 mt-12 bg-[#FAFAF8]/40 backdrop-blur-md p-10 rounded-2xl border border-[#C7A66A]/20 shadow-2xl shadow-[#C7A66A]/5">
          <FadeIn delay={0.1} direction="up">
            <span className="text-[#C7A66A] tracking-[0.3em] text-xs font-semibold uppercase">
              TAROT • ASTROLOGY • HEALING
            </span>
          </FadeIn>
          
          <FadeIn delay={0.3} direction="up">
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#292724] leading-[1.1]">
              Guidance for the <br />
              <span className="text-[#5C2C35] italic">Journey Within</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.5} direction="up">
            <p className="text-lg md:text-xl text-[#8C8376] max-w-2xl mx-auto leading-relaxed font-light">
              Step into a sanctuary of insight. Unlock the mysteries of your soul through expert readings, ancient astrology, and deep energy healing.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.7} direction="up">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Link 
                href="/services" 
                className={buttonVariants({ 
                  size: "lg", 
                  className: "w-full sm:w-auto text-sm tracking-wider uppercase px-12 h-14 bg-gradient-to-br from-[#D4B886] to-[#C7A66A] text-white hover:opacity-90 shadow-lg shadow-[#C7A66A]/20 transition-all rounded-sm" 
                })}
              >
                Book a Reading
              </Link>
              <Link 
                href="/crystals" 
                className={buttonVariants({ 
                  size: "lg", 
                  variant: "outline", 
                  className: "w-full sm:w-auto text-sm tracking-wider uppercase px-12 h-14 border-[#C7A66A]/50 text-[#292724] hover:bg-[#C7A66A]/5 transition-all rounded-sm" 
                })}
              >
                Shop Crystals
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60">
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#C7A66A] to-transparent"></div>
        </div>
      </section>

      {/* 2. TAROT SECTION */}
      <section className="w-full min-h-[80vh] py-32 relative overflow-hidden bg-transparent border-t border-[#C7A66A]/10">
        <div className="container px-4 md:px-8 mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 h-[500px] relative">
            <SceneWrapper environment="studio">
              <TarotCard3D />
            </SceneWrapper>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <FadeIn direction="left">
              <span className="text-[#C7A66A] tracking-[0.2em] text-xs font-semibold uppercase">The Cards Speak</span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#292724] mt-2">Tarot Readings</h2>
              <div className="w-12 h-px bg-[#C7A66A] my-8"></div>
              <p className="text-xl text-[#8C8376] font-light leading-relaxed mb-8">
                Sometimes, you already know the answer. You just need clarity. 
                Experience a private reading where ancient archetypes meet modern intuition to guide your life, career, and relationships.
              </p>
              <Link href="/services/tarot-audio-call" className="group flex items-center text-[#5C2C35] font-medium tracking-wide uppercase text-sm">
                Explore Tarot Services
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. ASTROLOGY SECTION */}
      <section className="w-full min-h-[80vh] py-32 relative overflow-hidden bg-[#FAFAF8] border-t border-[#C7A66A]/10">
        <div className="container px-4 md:px-8 mx-auto flex flex-col lg:flex-row-reverse items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 h-[500px] relative">
            <SceneWrapper environment="studio">
              <ZodiacWheel3D />
            </SceneWrapper>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <FadeIn direction="right">
              <span className="text-[#C7A66A] tracking-[0.2em] text-xs font-semibold uppercase">Written in the Stars</span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#292724] mt-2">Vedic Astrology</h2>
              <div className="w-12 h-px bg-[#C7A66A] my-8"></div>
              <p className="text-xl text-[#8C8376] font-light leading-relaxed mb-8">
                Understand your karmic blueprint. Jyotish (Vedic Astrology) offers profound insights into your soul's journey, revealing the timing of major life events and your true cosmic potential.
              </p>
              <Link href="/services/vedic-astrology-call" className="group flex items-center text-[#5C2C35] font-medium tracking-wide uppercase text-sm">
                Discover Your Chart
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. HEALING SECTION */}
      <section className="w-full min-h-[80vh] py-32 relative overflow-hidden bg-transparent border-t border-[#C7A66A]/10">
        <div className="container px-4 md:px-8 mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 h-[600px] relative">
            <SceneWrapper environment="studio">
              <ChakraStones3D />
            </SceneWrapper>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <FadeIn direction="left">
              <span className="text-[#C7A66A] tracking-[0.2em] text-xs font-semibold uppercase">Energy Alignment</span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#292724] mt-2">Chakra Healing</h2>
              <div className="w-12 h-px bg-[#C7A66A] my-8"></div>
              <p className="text-xl text-[#8C8376] font-light leading-relaxed mb-8">
                Clear blockages and restore your natural energetic flow. Our deep healing sessions balance your seven physical and spiritual centers, bringing peace to mind, body, and spirit.
              </p>
              <Link href="/services/seven-chakra-healing" className="group flex items-center text-[#5C2C35] font-medium tracking-wide uppercase text-sm">
                Begin Healing
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. AKASHIC RECORDS SECTION */}
      <section className="w-full min-h-[80vh] py-32 relative overflow-hidden bg-[#FAFAF8] border-t border-[#C7A66A]/10">
        <div className="container px-4 md:px-8 mx-auto flex flex-col lg:flex-row-reverse items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 h-[500px] relative">
            <SceneWrapper environment="studio">
              <AkashicBook3D />
            </SceneWrapper>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <FadeIn direction="right">
              <span className="text-[#C7A66A] tracking-[0.2em] text-xs font-semibold uppercase">The Book of Life</span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#292724] mt-2">Akashic Records</h2>
              <div className="w-12 h-px bg-[#C7A66A] my-8"></div>
              <p className="text-xl text-[#8C8376] font-light leading-relaxed mb-8">
                Access the energetic archive of your soul's past, present, and future possibilities. Understand past-life connections and receive high-vibrational guidance for your current path.
              </p>
              <Link href="/services/akashic-record-reading" className="group flex items-center text-[#5C2C35] font-medium tracking-wide uppercase text-sm">
                Open Your Records
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 6. CRYSTAL SHOP SECTION */}
      <section className="w-full min-h-[80vh] py-32 relative overflow-hidden bg-transparent border-t border-[#C7A66A]/10">
        <div className="container px-4 md:px-8 mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 h-[500px] relative">
            <SceneWrapper environment="studio">
              <CrystalCluster />
            </SceneWrapper>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <FadeIn direction="left">
              <span className="text-[#C7A66A] tracking-[0.2em] text-xs font-semibold uppercase">Earth's Magic</span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#292724] mt-2">Crystal Boutique</h2>
              <div className="w-12 h-px bg-[#C7A66A] my-8"></div>
              <p className="text-xl text-[#8C8376] font-light leading-relaxed mb-8">
                Discover our curated collection of ethically sourced crystals. Each piece is cleansed and charged under the full moon to amplify its natural vibrational frequencies.
              </p>
              <Link href="/crystals" className="group flex items-center text-[#5C2C35] font-medium tracking-wide uppercase text-sm">
                Shop Collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION (CELESTIAL PORTAL) */}
      <section className="w-full min-h-[70vh] py-32 relative overflow-hidden bg-[#FAFAF8] border-t border-[#C7A66A]/10 flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <SceneWrapper environment="studio">
            <CelestialPortal3D />
          </SceneWrapper>
        </div>
        
        <div className="z-10 max-w-2xl bg-white/40 backdrop-blur-md p-12 rounded-lg border border-[#C7A66A]/20 shadow-xl">
          <FadeIn direction="up">
            <Moon className="w-8 h-8 text-[#C7A66A] mx-auto mb-6" />
            <h2 className="font-heading text-4xl md:text-5xl text-[#292724] mb-6">Begin Your Journey</h2>
            <p className="text-[#8C8376] mb-8 text-lg font-light">
              Step through the portal. The answers you seek are waiting on the other side.
            </p>
            <Link 
              href="/services" 
              className={buttonVariants({ 
                size: "lg", 
                className: "text-sm tracking-wider uppercase px-12 h-14 bg-gradient-to-br from-[#D4B886] to-[#C7A66A] text-white hover:opacity-90 shadow-lg shadow-[#C7A66A]/20 transition-all rounded-sm" 
              })}
            >
              Enter Now
            </Link>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}

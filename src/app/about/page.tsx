import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "About Us | Mystic Journeys",
  description: "Learn about our mission to provide authentic spiritual guidance and healing.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF8] text-[#3A332C] selection:bg-[#C7A66A] selection:text-white overflow-hidden">
      
      {/* 1. HERO - EMOTIONAL STATEMENT */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           {/* Subtle radial gradient to focus the center */}
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.05)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-[#292724] leading-[1.1]">
            Sometimes, you don’t need <br className="hidden md:block" />
            <span className="italic font-light text-[#8A7961]">another answer.</span>
          </h1>
          
          <h2 className="font-serif text-3xl md:text-5xl text-[#5C5144] font-light">
            You simply need a little <span className="italic">clarity.</span>
          </h2>

          <div className="pt-12 max-w-2xl mx-auto space-y-6 text-[#5C5144] text-lg md:text-xl font-light leading-relaxed">
            <p>
              Mystic Journeys was created for those moments when life feels uncertain — when you’re standing between where you’ve been and where you’re meant to go.
            </p>
            <p>
              We are a collective of intuitive readers, astrologers, tarot practitioners, and energy healers who believe that meaningful guidance begins with listening.
            </p>
            <p className="italic text-[#3A332C]">
              Not telling you what your future will be.<br/>
              Not making promises about what must happen.<br/>
              But helping you understand where you are, what you may be feeling, and what possibilities lie ahead.
            </p>
            <p className="font-medium text-[#292724] pt-4">
              Because your journey is uniquely yours.
            </p>
          </div>

          <div className="pt-12">
            <Link 
              href="/services" 
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#292724] text-[#FCFBF7] rounded-full text-sm tracking-widest uppercase hover:bg-[#C7A66A] transition-all duration-500"
            >
              Meet Our Guides
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. WHY MYSTIC JOURNEYS - 3 GLASS CARDS */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[#C7A66A] text-sm tracking-[0.3em] uppercase mb-4 block">A Space to Come Back to Yourself</span>
            <h3 className="font-serif text-4xl md:text-5xl text-[#292724] font-light max-w-3xl mx-auto">
              Modern life can be loud. Sometimes, beneath all that noise, your own intuition becomes difficult to hear.
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group relative p-10 rounded-[2rem] border border-[#E5DFD3] bg-white/40 backdrop-blur-md hover:bg-white/60 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                <span className="text-8xl">🌙</span>
              </div>
              <h4 className="font-serif text-2xl text-[#292724] mb-4">Reconnect</h4>
              <p className="text-[#5C5144] leading-relaxed font-light">
                Quiet the noise and listen to your intuition. We create a safe, judgment-free space for you to pause and reflect on what truly matters to your soul.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group relative p-10 rounded-[2rem] border border-[#E5DFD3] bg-white/40 backdrop-blur-md hover:bg-white/60 transition-all duration-500 overflow-hidden md:-translate-y-8">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                <span className="text-8xl">✦</span>
              </div>
              <h4 className="font-serif text-2xl text-[#292724] mb-4">Understand</h4>
              <p className="text-[#5C5144] leading-relaxed font-light">
                Explore the patterns, emotions, and possibilities shaping your present. Gain a deeper understanding of the energetic currents flowing through your life.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group relative p-10 rounded-[2rem] border border-[#E5DFD3] bg-white/40 backdrop-blur-md hover:bg-white/60 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                <span className="text-8xl">🪞</span>
              </div>
              <h4 className="font-serif text-2xl text-[#292724] mb-4">Choose</h4>
              <p className="text-[#5C5144] leading-relaxed font-light">
                Gain perspective without giving away your free will. Our goal isn't to make decisions for you, but to help you see clearly so you can choose your own path.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GUIDANCE, NOT PREDICTIONS */}
      <section className="relative py-40 bg-[#1A1816] text-[#FCFBF7] overflow-hidden">
        {/* Abstract Celestial Background */}
        <div className="absolute inset-0 opacity-40">
           <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.15)_0%,transparent_60%)] blur-3xl" />
           <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_60%)] blur-3xl" />
           {/* Faint Stars using CSS background */}
           <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-12">
          <span className="text-[#C7A66A] text-sm tracking-[0.3em] uppercase">Our Philosophy</span>
          
          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">
            Your future isn't a fixed destination.<br />
            <span className="italic text-[#E5DFD3]">It's a landscape of possibilities.</span>
          </h2>

          <div className="space-y-6 text-[#A89F91] text-lg font-light max-w-2xl mx-auto leading-relaxed">
            <p>
              We don't believe your life is written in stone.
            </p>
            <p>
              Tarot and Astrology can offer powerful mirrors. They can help you explore patterns, relationships, opportunities, and the energies surrounding a particular moment.
            </p>
            <p>
              But they don't take away your free will. A reading isn't a fixed destination. It's a conversation with the present — a chance to understand yourself a little better.
            </p>
            <p className="text-xl text-[#C7A66A] pt-6 font-medium italic">
              "You choose the path. We simply help you see it more clearly."
            </p>
          </div>
        </div>
      </section>

      {/* 4. PRACTITIONERS */}
      <section className="py-32 px-6 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-6">
            <span className="text-[#C7A66A] text-sm tracking-[0.3em] uppercase">People Before Predictions</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#292724] font-light">
              Real people.<br/>
              <span className="italic text-[#8A7961]">Real intuition. Real conversations.</span>
            </h2>
            <p className="text-[#5C5144] max-w-2xl mx-auto font-light leading-relaxed">
              Whatever brings you here, you deserve to be met with empathy, honesty, and respect. We carefully select practitioners who bring compassion and integrity to every reading.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Practitioner 1 */}
            <div className="flex flex-col items-center text-center space-y-6 group">
              <div className="relative w-64 h-80 rounded-full overflow-hidden mb-4 p-2 border border-[#E5DFD3] transition-all duration-700 group-hover:border-[#C7A66A]">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop" 
                    alt="Elaria" 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-[#292724]">Elaria</h4>
                <p className="text-[#C7A66A] text-sm tracking-widest uppercase mt-2">Vedic Astrology & Tarot</p>
              </div>
              <p className="italic text-[#5C5144] font-light text-sm max-w-xs">
                "The stars do not command, they simply illuminate the terrain."
              </p>
            </div>

            {/* Practitioner 2 */}
            <div className="flex flex-col items-center text-center space-y-6 group md:translate-y-12">
              <div className="relative w-64 h-80 rounded-[4rem] overflow-hidden mb-4 p-2 border border-[#E5DFD3] transition-all duration-700 group-hover:border-[#C7A66A]">
                <div className="relative w-full h-full rounded-[3.5rem] overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop" 
                    alt="Kaelen" 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-[#292724]">Kaelen</h4>
                <p className="text-[#C7A66A] text-sm tracking-widest uppercase mt-2">Intuitive Energy Healing</p>
              </div>
              <p className="italic text-[#5C5144] font-light text-sm max-w-xs">
                "Healing isn't fixing what is broken, it is remembering what is whole."
              </p>
            </div>

            {/* Practitioner 3 */}
            <div className="flex flex-col items-center text-center space-y-6 group">
              <div className="relative w-64 h-80 rounded-t-full overflow-hidden mb-4 p-2 border border-[#E5DFD3] transition-all duration-700 group-hover:border-[#C7A66A]">
                <div className="relative w-full h-full rounded-t-full overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" 
                    alt="Seraphina" 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-[#292724]">Seraphina</h4>
                <p className="text-[#C7A66A] text-sm tracking-widest uppercase mt-2">Akashic Records Reader</p>
              </div>
              <p className="italic text-[#5C5144] font-light text-sm max-w-xs">
                "Every soul carries a library. We are simply learning how to read the pages."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EMOTIONAL ENDING */}
      <section className="relative py-40 bg-gradient-to-b from-[#1A1816] to-[#0A0908] text-[#FCFBF7] overflow-hidden">
        {/* Glowing Moon Effect */}
        <div className="absolute inset-0 flex justify-center items-center opacity-30 pointer-events-none">
          <div className="w-[400px] h-[400px] bg-[#E8E2D2] rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-12">
          <p className="font-serif text-3xl md:text-5xl font-light leading-snug">
            Wherever you are in your journey, you don't have to have everything figured out.
          </p>
          <div className="pt-8">
            <Link 
              href="/services" 
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#C7A66A] text-[#1A1816] rounded-full text-sm font-medium tracking-widest uppercase hover:bg-[#E5DFD3] transition-all duration-500"
            >
              Begin Your Journey
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/animations/FadeIn';
import { PriceDisplay } from '@/components/services/PriceDisplay';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { CrystalCluster } from '@/components/3d/CrystalCluster';
import { InteractiveCrystalImage } from '@/components/3d/InteractiveCrystalImage';
import { CRYSTAL_LORE } from '@/data/crystals';
import { 
  Sparkles, Star, Zap, Shield, Moon, Sun, 
  ArrowRight, Info, CheckCircle2, Eye
} from 'lucide-react';
import { AddToCartButton } from '@/components/crystals/AddToCartButton';

interface CrystalPageProps {
  params: {
    slug: string;
  };
}

export default async function CrystalDetailPage({ params }: CrystalPageProps) {
  const supabase = await createClient();
  const { slug } = await params;

  const { data: product } = await supabase
    .from('products')
    .select(`
      id,
      name,
      description,
      product_variants (
        id,
        current_price,
        compare_at_price
      )
    `)
    .eq('slug', slug)
    .single();

  if (!product) {
    notFound();
  }

  const variant = product.product_variants?.[0];
  const lore = CRYSTAL_LORE[slug] || CRYSTAL_LORE['black-lava'];
  const imageUrl = `/images/crystals/${slug}-v2.jpg`;

  return (
    <main className="min-h-screen bg-background text-foreground pb-24 overflow-hidden relative selection:bg-primary/30 selection:text-primary">
      
      {/* 3D Global Background */}
      <div className="fixed inset-0 z-0 opacity-30 pointer-events-none mix-blend-screen">
        <SceneWrapper environment="city">
          <CrystalCluster />
        </SceneWrapper>
      </div>

      <div className="container px-4 md:px-8 mx-auto relative z-10 pt-24">
        
        {/* ================= HERO SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-32">
          <FadeIn direction="right" delay={0.1}>
            <InteractiveCrystalImage src={imageUrl} alt={product.name} />
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 w-fit mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium tracking-wider uppercase text-primary/80">
                {lore.tagline}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              {product.name}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-10 font-light">
              {product.description}
            </p>

            {/* Purchasing Card */}
            <div className="p-8 rounded-[2rem] bg-card/60 border border-white/10 dark:border-white/5 shadow-2xl backdrop-blur-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Energy Exchange</h3>
                  {variant ? (
                    <PriceDisplay 
                      currentPrice={variant.current_price} 
                      compareAtPrice={variant.compare_at_price}
                      className="text-4xl font-serif"
                    />
                  ) : (
                    <div className="text-4xl font-serif">₹755</div>
                  )}
                </div>
                
                {variant && (
                  <AddToCartButton 
                    product={product} 
                    variant={variant} 
                    imageUrl={imageUrl} 
                  />
                )}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* ================= QUICK FACTS GRID ================= */}
        <FadeIn direction="up" delay={0.3} className="mb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Crystal Resonance</h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col items-center text-center hover:bg-primary/10 transition-colors">
              <Star className="w-8 h-8 text-primary/60 mb-3" />
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Zodiac</h4>
              <p className="font-medium">{lore.quickInfo.zodiac}</p>
            </div>
            <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col items-center text-center hover:bg-primary/10 transition-colors">
              <Moon className="w-8 h-8 text-primary/60 mb-3" />
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Planet</h4>
              <p className="font-medium">{lore.quickInfo.planet}</p>
            </div>
            <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col items-center text-center hover:bg-primary/10 transition-colors">
              <Zap className="w-8 h-8 text-primary/60 mb-3" />
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Element</h4>
              <p className="font-medium">{lore.quickInfo.element}</p>
            </div>
            <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col items-center text-center hover:bg-primary/10 transition-colors">
              <Shield className="w-8 h-8 text-primary/60 mb-3" />
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Chakra</h4>
              <p className="font-medium">{lore.quickInfo.chakra}</p>
            </div>
          </div>
        </FadeIn>

        {/* ================= THE LORE (Spiritual & Astro) ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-32">
          <FadeIn direction="right" delay={0.1}>
            <div className="h-full p-10 rounded-[2.5rem] bg-card border border-white/5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Sparkles className="w-32 h-32" />
              </div>
              <h3 className="text-2xl font-serif mb-6 relative z-10">Spiritual Meaning</h3>
              <p className="text-muted-foreground leading-relaxed text-lg font-light relative z-10">
                {lore.spiritualMeaning}
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="h-full p-10 rounded-[2.5rem] bg-primary/5 border border-primary/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Moon className="w-32 h-32" />
              </div>
              <h3 className="text-2xl font-serif mb-6 relative z-10 text-primary">Astrological Connection</h3>
              <p className="text-muted-foreground leading-relaxed text-lg font-light relative z-10">
                {lore.astrologicalConnection}
              </p>
            </div>
          </FadeIn>
        </div>

        {/* ================= BENEFITS ================= */}
        <div className="mb-32">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl font-serif mb-12 text-center">Benefits & Uses</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lore.benefits.map((benefit: any, i: number) => (
              <FadeIn key={i} direction="up" delay={0.1 * i}>
                <div className="h-full p-8 rounded-[2rem] bg-card border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <h4 className="text-lg font-medium">{benefit.title}</h4>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* ================= CARE & USAGE (Who, How to use, Cleanse, Appearance) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          
          {/* Who Should Use */}
          <FadeIn direction="up" delay={0.1} className="lg:col-span-1">
            <div className="p-8 rounded-[2rem] bg-card border border-border/50 h-full flex flex-col">
              <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" /> Who Is This For?
              </h3>
              <p className="text-muted-foreground leading-relaxed flex-grow">
                {lore.targetAudience}
              </p>
              
              <div className="mt-8 pt-8 border-t border-border/50">
                <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" /> Appearance
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {lore.appearance}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* How to Use List */}
          <FadeIn direction="up" delay={0.2} className="lg:col-span-1">
            <div className="p-8 rounded-[2rem] bg-card border border-border/50 h-full">
              <h3 className="text-xl font-serif mb-6">How to Incorporate</h3>
              <ul className="space-y-4">
                {lore.howToUse.map((use: string, i: number) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-5 h-5 text-primary/60 shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Cleansing & Charging */}
          <FadeIn direction="up" delay={0.3} className="lg:col-span-1">
            <div className="p-8 rounded-[2rem] bg-card border border-border/50 h-full flex flex-col">
              <h3 className="text-xl font-serif mb-6">Cleansing Methods</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {lore.cleansing.map((cleanse: any, i: number) => (
                  <div key={i} className="p-4 rounded-2xl bg-secondary/50 flex flex-col items-center justify-center text-center gap-2">
                    {cleanse.icon}
                    <span className="text-xs font-medium text-muted-foreground">{cleanse.title}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <h3 className="text-sm font-serif mb-2 text-primary">How to Charge</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {lore.charging}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* ================= ASTROLOGY ALIGNMENT CTA ================= */}
        <FadeIn direction="up">
          <div className="relative rounded-[3rem] overflow-hidden border border-primary/20 bg-card p-1">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5"></div>
            
            <div className="relative px-8 py-16 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 mb-6">
                  <Star className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">Cosmic Alignment</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-serif mb-6">
                  Is {product.name} Aligned With You?
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  While {product.name} is traditionally powerful for <span className="text-foreground font-medium">{lore.quickInfo.zodiac}</span>, 
                  your personal astrological chart may crave entirely different energies depending on planetary transits.
                </p>
                
                <Link href="/crystals" className="inline-flex">
                  <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90 text-lg group">
                    Find Your Crystal 
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
              
              <div className="w-full md:w-auto flex-shrink-0 grid grid-cols-1 gap-4">
                {lore.quickInfo.zodiac.split(',').map((sign: string, i: number) => {
                  const cleanSign = sign.trim();
                  return (
                    <Link 
                      key={i} 
                      href={`/crystals?zodiac=${cleanSign.toLowerCase()}`}
                      className="flex items-center justify-between gap-8 p-6 rounded-2xl bg-background border border-white/5 shadow-lg min-w-[280px] hover:scale-105 hover:bg-primary/5 hover:border-primary/20 transition-all duration-300 group/link cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover/link:bg-primary/30 transition-colors">
                          <Star className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-serif text-lg">{cleanSign}</span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover/link:text-primary group-hover/link:translate-x-1 transition-all" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
        
      </div>
    </main>
  );
}

import { SceneWrapper } from "@/components/3d/SceneWrapper";
import { CrystalCluster } from "@/components/3d/CrystalCluster";
import { FadeIn } from "@/components/animations/FadeIn";
import { createClient } from "@/lib/supabase/server";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/services/PriceDisplay";

export const metadata = {
  title: 'Crystal Collection | Mystic Journeys',
  description: 'Crystals chosen to accompany your intentions and journey.',
};

export default async function CrystalsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from('products')
    .select(`
      id,
      name,
      slug,
      product_variants (
        id,
        current_price,
        compare_at_price
      ),
      product_images (
        image_url
      )
    `)
    .eq('is_active', true);

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-background">
      {/* 3D Header Section */}
      <div className="relative w-full h-[60vh] min-h-[500px] overflow-hidden border-b border-border/50 mb-16 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
           <SceneWrapper environment="city">
             <CrystalCluster />
           </SceneWrapper>
           {/* Luxury Overlay Gradient */}
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
           <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50 pointer-events-none" />
        </div>
        
        <div className="container px-4 md:px-8 mx-auto relative z-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs uppercase tracking-widest text-primary mb-6 backdrop-blur-md">
              Ethically Sourced
            </div>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-foreground drop-shadow-lg tracking-tight">
              Crystal Collection
            </h1>
            <div className="w-24 h-px bg-primary/50 mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto text-xl font-medium tracking-wide">
              Crystals chosen to accompany your intentions and journey.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="container px-4 md:px-8 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products?.map((product, index) => {
            const variant = product.product_variants?.[0];
            const imageUrl = `/images/crystals/${product.slug}-v2.jpg`;
            
            return (
              <FadeIn key={product.id} delay={index * 0.1}>
                <div className="group relative rounded-2xl border border-border/50 bg-card overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 flex flex-col h-full">
                  <div className="relative aspect-square overflow-hidden bg-black/20">
                    <Image
                      src={imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow relative bg-card">
                    {/* Decorative Top Line */}
                    <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <h3 className="text-2xl font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    
                    <div className="mt-auto pt-4 border-t border-border/50">
                      {variant ? (
                        <PriceDisplay
                          currentPrice={variant.current_price}
                          compareAtPrice={variant.compare_at_price}
                          className="flex-col !items-start gap-1"
                        />
                      ) : (
                        <PriceDisplay
                          currentPrice={755}
                          compareAtPrice={999}
                          className="flex-col !items-start gap-1"
                        />
                      )}
                    </div>
                  </div>
                  
                  <Link href={`/crystals/${product.slug}`} className="absolute inset-0 z-20">
                    <span className="sr-only">View {product.name}</span>
                  </Link>
                  
                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 z-10 bg-background/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6">
                    <div className="w-full bg-primary text-primary-foreground font-medium tracking-wide translate-y-4 group-hover:translate-y-0 transition-all duration-500 h-10 px-4 py-2 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background shadow-[0_0_15px_rgba(212,175,55,0.3)] border border-primary/20">
                      View Crystal
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </div>
  );
}

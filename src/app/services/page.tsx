import { SceneWrapper } from "@/components/3d/SceneWrapper";
import { ZodiacWheel } from "@/components/3d/ZodiacWheel";
import { FadeIn } from "@/components/animations/FadeIn";
import { createClient } from "@/lib/supabase/server";
import { ServiceCard3D } from "@/components/services/ServiceCard3D";

export const revalidate = 60; // Revalidate every minute

export default async function ServicesPage() {
  const supabase = await createClient();

  const { data: services } = await supabase
    .from("services")
    .select("*, variants:service_variants(*)")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  return (
    <div className="flex flex-col min-h-screen pt-12 pb-32">
      {/* Image Header Section */}
      <div className="relative w-full h-[50vh] overflow-hidden mb-16 flex items-center justify-center">
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=2000&auto=format&fit=crop" 
            alt="Warm mystical background" 
            className="w-full h-full object-cover object-center opacity-80"
          />
          {/* Subtle gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF8] via-[#FAFAF8]/40 to-transparent pointer-events-none"></div>
        </div>
        
        <div className="container px-4 md:px-8 mx-auto relative z-10 text-center pt-24">
          <FadeIn>
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-[#C7A66A]"></div>
              <span className="text-[#C7A66A] tracking-[0.3em] text-sm uppercase font-semibold">The Reading Room</span>
              <div className="w-12 h-[1px] bg-[#C7A66A]"></div>
            </div>
            
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 text-[#292724] drop-shadow-sm">
              Spiritual Services
            </h1>
            
            <p className="text-[#8C8376] max-w-2xl mx-auto text-xl font-light leading-relaxed">
              Select a card to explore the mysteries within. Each reading is a doorway to deeper understanding.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="container px-4 md:px-8 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
          {services?.map((service, index) => {
            const startingPrice = Math.min(...(service.variants?.map((v: any) => v.current_price) || [0]));
            return (
              <FadeIn key={service.id} delay={index * 0.1}>
                <ServiceCard3D 
                  id={service.id}
                  name={service.name}
                  slug={service.slug}
                  short_description={service.short_description}
                  service_type={service.service_type}
                  starting_price={startingPrice}
                />
              </FadeIn>
            );
          })}
        </div>
      </div>
    </div>
  );
}

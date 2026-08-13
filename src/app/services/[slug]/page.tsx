import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { FadeIn } from "@/components/animations/FadeIn";
import { MysticBackground } from "@/components/animations/MysticBackground";
import { servicesContent, universalReasons, universalFaqs } from "@/data/services-content";
import { Star } from "lucide-react";

export const revalidate = 60;

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetailPage(props: ServicePageProps) {
  const params = await props.params;
  const slug = params.slug;
  const supabase = await createClient();

  const { data: service } = await supabase
    .from("services")
    .select(`
      *,
      variants:service_variants(*),
      service_experts(
        experts(*)
      )
    `)
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (!service) {
    notFound();
  }

  const content = servicesContent[slug] || servicesContent["default"];

  return (
    <div className="flex flex-col min-h-screen bg-transparent relative">

      {/* FULL SCREEN HERO & BOOKING AREA */}
      <section className="relative w-full min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden border-b border-[#E5DED0]">
        <MysticBackground />
        
        <div className="container px-4 md:px-8 mx-auto max-w-[1400px] relative z-10 h-full flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

            {/* Left: Experience / Content Area (60-65%) */}
            <div className="lg:col-span-7 xl:col-span-8 text-center lg:text-left pt-8 lg:pt-0">
              <FadeIn>
                <span className="text-[#C7A66A] tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
                  {service.name}
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-[4.5rem] text-[#292724] mb-6 leading-[1.1] tracking-tight max-w-3xl">
                  {content.hero.tagline}
                </h1>
                <p className="text-lg md:text-xl text-[#8C8376] font-light leading-relaxed mb-6 max-w-2xl">
                  {content.hero.description}
                </p>
                <p className="text-xl md:text-2xl font-serif italic text-[#C7A66A] max-w-2xl">
                  {"Come with a question. Leave with a clearer perspective."}
                </p>
              </FadeIn>
            </div>

            {/* Right: Booking Panel (35-40%) */}
            <div className="lg:col-span-5 xl:col-span-4 relative">
              <FadeIn delay={0.2}>
                <BookingWidget service={service} />
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* ADDITIONAL CONTENT SECTIONS (Moved below the fold) */}
      <div className="container px-4 md:px-8 mx-auto max-w-4xl py-32 space-y-32 bg-[#FCFBF7] relative z-20">

        <FadeIn>
          <div className="space-y-12">
            <div className="text-center md:text-left">
              <h2 className="font-heading text-4xl text-[#292724] mb-4">What brought you here?</h2>
              <p className="text-[#8C8376] text-lg font-light">{"Instead of forcing you to relate to tarot, let\u2019s talk about what\u2019s actually on your mind."}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {universalReasons.map((reason, idx) => (
                <div key={idx} className="flex gap-6 p-6 rounded-[2rem] bg-white border border-[#E5DED0] hover:border-[#C7A66A]/50 transition-colors shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FCFBF7] flex items-center justify-center border border-[#E5DED0]">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#292724] mb-2">{reason.title}</h3>
                    <p className="text-[#8C8376] font-light leading-relaxed text-sm">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="space-y-12 relative">
            <h2 className="font-heading text-4xl text-[#292724] text-center mb-16">What happens during your reading?</h2>
            <div className="space-y-12 relative max-w-3xl mx-auto">
              <div className="absolute left-6 top-10 bottom-10 w-px bg-gradient-to-b from-[#C7A66A] via-[#C7A66A]/30 to-transparent hidden md:block" />
              {[
                { num: "01", title: "Bring your question", desc: "Before the session, you\u2019ll have the opportunity to share what\u2019s been on your mind." },
                { num: "02", title: "We explore the cards", desc: "Your reader connects the cards to your situation, focusing on the themes and possibilities surrounding your question." },
                { num: "03", title: "We go deeper", desc: "The conversation is personal and interactive. You can ask follow-up questions and explore what matters most to you." },
                { num: "04", title: "Leave with perspective", desc: "You\u2019ll receive a thoughtful interpretation designed to help you reflect, understand and move forward with greater clarity." },
              ].map((step) => (
                <div key={step.num} className="relative flex flex-col md:flex-row gap-6 md:gap-12">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FCFBF7] border-2 border-[#C7A66A] flex items-center justify-center z-10">
                    <span className="font-serif font-bold text-[#C7A66A]">{step.num}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#292724] mb-2">{step.title}</h3>
                    <p className="text-[#8C8376] font-light">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="space-y-12">
            <h2 className="font-heading text-4xl text-[#292724] text-center">Your reading includes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {content.benefits.map((benefit: any, idx: number) => (
                <div key={idx} className="p-6 rounded-[2rem] bg-white border border-[#E5DED0] shadow-sm">
                  <h3 className="font-semibold text-[#292724] mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#C7A66A]" /> {benefit.title}
                  </h3>
                  <p className="text-[#8C8376] font-light text-sm leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="p-12 md:p-16 rounded-[3rem] bg-[#FCFBF7] border border-[#E5DED0] relative max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl text-[#292724] mb-6">Before you book</h2>
            <p className="text-[#8C8376] mb-8 font-light">{"You don\u2019t need to prepare anything complicated."}</p>
            <ol className="space-y-4 text-[#292724] font-medium text-left max-w-md mx-auto">
              <li className="flex gap-4"><span className="text-[#C7A66A]">1.</span> Think about what you want clarity around.</li>
              <li className="flex gap-4"><span className="text-[#C7A66A]">2.</span> Choose the session length that feels right.</li>
              <li className="flex gap-4"><span className="text-[#C7A66A]">3.</span> Keep an open mind.</li>
              <li className="flex gap-4"><span className="text-[#C7A66A]">4.</span> Come ready to talk honestly.</li>
            </ol>
            <p className="mt-8 text-sm text-[#8C8376] italic">{"You don\u2019t need to know how tarot works. We\u2019ll guide you through it."}</p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="space-y-12 max-w-3xl mx-auto">
            <h2 className="font-heading text-4xl text-[#292724] text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid gap-8">
              {universalFaqs.map((faq, idx) => (
                <div key={idx} className="pb-8 border-b border-[#E5DED0] last:border-0">
                  <h3 className="text-lg font-semibold text-[#292724] mb-3">{faq.question}</h3>
                  <p className="text-[#8C8376] font-light leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}

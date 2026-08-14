"use client";

import { useState, useTransition, useEffect, useRef } from "react";
import { format, addDays, isSameDay } from "date-fns";
import { Clock, Video, Loader2, ArrowRight, Lock, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/services/PriceDisplay";
import { getSlotsAction, holdSlotAction } from "@/app/actions/booking";
import { useCartStore } from "@/lib/store/cartStore";

interface BookingWidgetProps {
  service: any;
}

const durationMeta: Record<number, { title: string, desc: string, popular?: boolean }> = {
  10: { title: "Quick Clarity", desc: "One focused question" },
  20: { title: "Deeper Insight", desc: "One situation + follow-ups" },
  30: { title: "Full Perspective", desc: "Explore the bigger picture", popular: true },
  60: { title: "Deep Dive", desc: "Multiple questions / deeper exploration" },
};

export function BookingWidget({ service }: BookingWidgetProps) {
  const router = useRouter();
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    service.variants?.[0]?.id || ""
  );
  
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [slots, setSlots] = useState<any[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<any | null>(null);
  
  const [isLoadingSlots, startLoadingSlots] = useTransition();
  const [isHolding, startHolding] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedVariant = service.variants?.find((v: any) => v.id === selectedVariantId);

  // Generate next 14 days for horizontal calendar
  const today = new Date();
  const availableDates = Array.from({ length: 14 }).map((_, i) => addDays(today, i));

  const handleDateSelect = (newDate: Date) => {
    setDate(newDate);
    setSelectedSlot(null);
    setSlots([]);
    setErrorMsg(null);

    if (service.requires_slot) {
      startLoadingSlots(async () => {
        const dateStr = format(newDate, "yyyy-MM-dd");
        const res = await getSlotsAction(service.id, dateStr, selectedVariant?.duration_minutes);
        if (res.success && res.slots) {
          setSlots(res.slots.filter((s: any) => s.status === "available"));
        } else {
          setErrorMsg(res.error || "Failed to load slots");
        }
      });
    }
  };

  const addItem = useCartStore((state) => state.addItem);

  const handleContinue = () => {
    if (!selectedVariant) return;

    if (service.requires_slot) {
      if (!selectedSlot) return;
      
      startHolding(async () => {
        setErrorMsg(null);
        const res = await holdSlotAction(
          service.id,
          selectedVariant.id,
          new Date(selectedSlot.startAt).toISOString(),
          new Date(selectedSlot.endAt).toISOString()
        );
        
        if (res.success) {
          addItem({
            type: "service",
            itemId: service.id,
            variantId: selectedVariant.id,
            slotId: res.slotId,
            name: service.name,
            variantName: selectedVariant.name,
            price: selectedVariant.current_price,
            compareAtPrice: selectedVariant.compare_at_price,
            quantity: 1,
            dateString: format(new Date(selectedSlot.startAt), "MMM d, h:mm a")
          });
        } else {
          setErrorMsg(res.error || "Failed to hold slot");
          if (date) handleDateSelect(date);
        }
      });
    } else {
      addItem({
        type: "service",
        itemId: service.id,
        variantId: selectedVariant.id,
        name: service.name,
        variantName: selectedVariant.name,
        price: selectedVariant.current_price,
        compareAtPrice: selectedVariant.compare_at_price,
        quantity: 1
      });
    }
  };

  if (!service.variants || service.variants.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        This service is currently unavailable.
      </div>
    );
  }

  return (
    <div className="bg-white/40 backdrop-blur-md border border-[#E5DED0]/50 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-[#C7A66A]/5 relative z-10">
      
      <div className="mb-8">
        <h3 className="text-3xl font-heading text-[#292724] mb-2">Book Your Reading</h3>
        <p className="text-[#8C8376] font-light">Choose the time that feels right for you.</p>
      </div>
      
      {selectedVariant && (
        <div className="py-4 border-b border-[#E5DED0]/50 mb-8">
          <PriceDisplay
            currentPrice={selectedVariant.current_price}
            compareAtPrice={selectedVariant.compare_at_price}
          />
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-2xl border border-red-100">
          {errorMsg}
        </div>
      )}

      {/* DURATION SELECTOR */}
      <div className="space-y-4 mb-10">
        <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#C7A66A]">Choose your session</label>
        <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 snap-x scrollbar-hide">
          {service.variants.map((variant: any) => {
            const meta = durationMeta[variant.duration_minutes] || { title: variant.name, desc: "A personalized session" };
            const isSelected = selectedVariantId === variant.id;
            
            return (
              <button
                key={variant.id}
                onClick={() => setSelectedVariantId(variant.id)}
                className={`snap-center shrink-0 relative flex flex-col justify-center min-w-[200px] py-4 px-5 rounded-2xl transition-all duration-300 text-left ${
                  isSelected
                    ? "bg-gradient-to-br from-[#292724] to-[#1a1917] text-[#FCFBF7] shadow-xl shadow-[#292724]/20 ring-1 ring-[#C7A66A]/40 -translate-y-1"
                    : "bg-[#FCFBF7] border border-[#E5DED0] text-[#292724] hover:border-[#C7A66A]/60 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className={`flex flex-col items-center justify-center w-10 h-10 rounded-full border ${isSelected ? "border-[#C7A66A]/40 bg-[#C7A66A]/10" : "border-[#E5DED0] bg-white"}`}>
                    <span className={`text-lg font-bold leading-none ${isSelected ? "text-[#C7A66A]" : "text-[#292724]"}`}>
                      {variant.duration_minutes}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-sm font-semibold leading-tight ${isSelected ? "text-[#FCFBF7]" : "text-[#292724]"}`}>
                      {meta.title}
                    </span>
                    <span className={`text-[9px] uppercase tracking-wider ${isSelected ? "text-[#E5DED0]" : "text-[#8C8376]"}`}>
                      Minutes
                    </span>
                  </div>
                </div>
                
                <span className={`text-xs mt-2 block font-light leading-relaxed ${isSelected ? "text-[#E5DED0]/90" : "text-[#8C8376]"}`}>
                  {meta.desc}
                </span>

                {meta.popular && (
                  <span className="absolute top-3 right-3 text-[8px] bg-gradient-to-r from-[#C7A66A] to-[#D4B87A] text-white px-2 py-0.5 rounded-full font-bold tracking-widest uppercase shadow-sm">
                    Popular
                  </span>
                )}
                {isSelected && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#C7A66A]" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* HORIZONTAL DATE & TIME SELECTOR */}
      {service.requires_slot && (
        <div className="space-y-4 mb-10">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#C7A66A]">Select Date</label>
            {date && <span className="text-xs font-medium text-[#8C8376]">{format(date, "MMMM yyyy")}</span>}
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-4 -mx-2 px-2 snap-x scrollbar-hide">
            {availableDates.map((d, i) => {
              const isSelected = date ? isSameDay(d, date) : false;
              return (
                <button
                  key={i}
                  onClick={() => handleDateSelect(d)}
                  className={`snap-center shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded-[1.25rem] transition-all duration-300 border ${
                    isSelected
                      ? "bg-[#C7A66A] border-[#C7A66A] text-white shadow-lg shadow-[#C7A66A]/20"
                      : "bg-[#FCFBF7] border-[#E5DED0] text-[#292724] hover:border-[#C7A66A]/50 hover:bg-white"
                  }`}
                >
                  <span className={`text-[10px] uppercase font-semibold tracking-wider ${isSelected ? "text-white/80" : "text-[#8C8376]"}`}>
                    {format(d, "EEE")}
                  </span>
                  <span className={`text-lg font-bold leading-none mt-1 ${isSelected ? "text-white" : "text-[#292724]"}`}>
                    {format(d, "d")}
                  </span>
                </button>
              );
            })}
          </div>

          {date && (
            <div className="pt-2 animate-in fade-in slide-in-from-top-2">
              <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#C7A66A] block mb-4">Available Times</label>
              
              {isLoadingSlots ? (
                <div className="flex justify-center p-8 bg-[#FCFBF7]/50 rounded-2xl border border-[#E5DED0]/50">
                  <Loader2 className="h-6 w-6 animate-spin text-[#C7A66A]" />
                </div>
              ) : slots.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {slots.map((slot, i) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={i}
                        onClick={() => setSelectedSlot(slot)}
                        className={`h-11 text-sm rounded-xl transition-all duration-300 border font-medium ${
                          isSelected 
                          ? "bg-[#292724] border-[#292724] text-white shadow-md" 
                          : "bg-white border-[#E5DED0] text-[#292724] hover:border-[#C7A66A] hover:text-[#C7A66A]"
                        }`}
                      >
                        {format(new Date(slot.startAt), "h:mm a")}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 bg-[#FCFBF7] rounded-2xl border border-dashed border-[#E5DED0]">
                  <p className="text-sm text-[#8C8376] text-center">No available slots for this date.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* CTA FOOTER */}
      <div className="pt-4 space-y-6">
        <button 
          onClick={handleContinue}
          disabled={isHolding || (service.requires_slot && !selectedSlot)}
          className="w-full h-16 rounded-[1.25rem] bg-[#292724] hover:bg-[#1a1917] hover:shadow-[0_0_20px_rgba(199,166,106,0.3)] text-white flex items-center justify-center gap-3 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
          
          {isHolding ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <span className="font-serif italic text-lg tracking-wide flex items-center gap-2 relative z-10 text-[#FCFBF7]">
              {service.requires_slot && !selectedSlot ? "Select a time slot" : "Select Time Slot"} <ArrowRight className="w-4 h-4 text-[#C7A66A] group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          )}
        </button>

        <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-[#8C8376] uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-[#C7A66A]" /> Secure checkout</span>
          <span className="w-1 h-1 rounded-full bg-[#E5DED0]"></span>
          <span className="flex items-center gap-1.5"><EyeOff className="w-3.5 h-3.5 text-[#C7A66A]" /> Private session</span>
        </div>
      </div>
    </div>
  );
}

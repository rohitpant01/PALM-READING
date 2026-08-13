import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { CheckoutForm } from "@/components/booking/CheckoutForm";
import { redirect } from "next/navigation";

interface CheckoutPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CheckoutPage(props: CheckoutPageProps) {
  const searchParams = await props.searchParams;
  const serviceId = searchParams.service_id as string;
  const variantId = searchParams.variant_id as string;
  const slotId = searchParams.slot_id as string | undefined;

  if (!serviceId || !variantId) {
    redirect("/services");
  }

  const supabase = await createClient();

  // Fetch service, variant, and slot
  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("id", serviceId)
    .single();

  const { data: variant } = await supabase
    .from("service_variants")
    .select("*")
    .eq("id", variantId)
    .single();

  let slot = null;
  if (slotId) {
    const { data: fetchedSlot } = await supabase
      .from("booking_slots")
      .select("*")
      .eq("id", slotId)
      .single();
    slot = fetchedSlot;
    
    // If a slot was requested but it's no longer held or it's booked, redirect back
    if (!slot || slot.status === "booked") {
      redirect(`/services/${service?.slug}?error=slot_unavailable`);
    }
  }

  if (!service || !variant) {
    redirect("/services");
  }

  return (
    <div className="container max-w-4xl py-12 px-4 md:px-8">
      <h1 className="text-3xl font-heading font-bold mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7">
          <CheckoutForm 
            service={service} 
            variant={variant} 
            slot={slot} 
          />
        </div>
        
        <div className="md:col-span-5">
          <div className="rounded-xl border border-border/50 bg-card p-6 sticky top-24">
            <h3 className="font-heading font-semibold text-lg mb-4">Order Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between pb-4 border-b border-border/50">
                <div>
                  <p className="font-medium">{service.name}</p>
                  <p className="text-sm text-muted-foreground">{variant.name}</p>
                  {slot && (
                    <p className="text-sm text-primary mt-1">
                      {new Date(slot.start_at).toLocaleString('en-US', {
                        weekday: 'short', month: 'short', day: 'numeric',
                        hour: 'numeric', minute: '2-digit'
                      })}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{variant.current_price}</p>
                  {variant.compare_at_price > variant.current_price && (
                    <p className="text-sm line-through text-muted-foreground">
                      ₹{variant.compare_at_price}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between font-bold text-lg pt-2">
                <span>Total</span>
                <span>₹{variant.current_price}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

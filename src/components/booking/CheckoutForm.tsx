"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { processCheckoutAction } from "@/app/actions/checkout";

interface CheckoutFormProps {
  service: any;
  variant: any;
  slot?: any;
}

export function CheckoutForm({ service, variant, slot }: CheckoutFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("serviceId", service.id);
    formData.append("variantId", variant.id);
    if (slot) formData.append("slotId", slot.id);

    startTransition(async () => {
      setErrorMsg(null);
      const res = await processCheckoutAction(formData);
      
      if (res.success) {
        router.push(`/checkout/success?order=${res.orderNumber}`);
      } else {
        setErrorMsg(res.error || "An error occurred");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMsg && (
        <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20">
          {errorMsg}
        </div>
      )}
      
      <div className="space-y-4">
        <h3 className="text-xl font-heading font-semibold">Your Information</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">Full Name *</label>
            <input 
              id="name" 
              name="name" 
              required
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="John Doe" 
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
            <input 
              id="email" 
              name="email" 
              type="email"
              required
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="john@example.com" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
          <input 
            id="phone" 
            name="phone" 
            type="tel"
            className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
            placeholder="+91 98765 43210" 
          />
        </div>

        {service.service_type === "numerology" && (
          <div className="space-y-2">
            <label htmlFor="dob" className="text-sm font-medium">Date of Birth *</label>
            <input 
              id="dob" 
              name="dob" 
              type="date"
              required
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
            />
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="notes" className="text-sm font-medium">Any notes or context you'd like to share?</label>
          <textarea 
            id="notes" 
            name="notes" 
            className="flex min-h-[80px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
            placeholder="Share what's on your mind..." 
          />
        </div>
      </div>

        <div className="space-y-3 pt-2">
          <label className="text-sm font-medium">Payment Method</label>
          <div className="border border-border rounded-md p-4 flex items-center justify-between bg-muted/20">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full border-4 border-primary bg-background"></div>
              <span className="font-medium text-sm">Cash / Pay Later</span>
            </div>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Default</span>
          </div>
        </div>

      <div className="pt-6">
        <Button 
          type="submit" 
          size="lg" 
          className="w-full h-14 text-lg bg-[#292724] text-white hover:bg-[#1a1917]"
          disabled={isPending}
        >
          {isPending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
          Confirm Booking (Pay Later)
        </Button>
      </div>
    </form>
  );
}

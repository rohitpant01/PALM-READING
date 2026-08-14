"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/cartStore";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { processCartCheckoutAction } from "@/app/actions/checkoutCart";

export function CheckoutClient() {
  const router = useRouter();
  const { items, getTotals, clearCart } = useCartStore();
  const { subtotal } = getTotals();
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Mounted check for hydration
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const hasPhysicalProducts = items.some(item => item.type === "product");
  const hasNumerology = items.some(item => item.name.toLowerCase().includes("numerology"));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    const formData = new FormData(e.currentTarget);
    formData.append("cartItems", JSON.stringify(items));

    startTransition(async () => {
      setErrorMsg(null);
      const res = await processCartCheckoutAction(formData);
      
      if (res.success) {
        clearCart();
        router.push(`/checkout/success?order=${res.orderNumber}`);
      } else {
        setErrorMsg(res.error || "An error occurred");
      }
    });
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-serif mb-4">Your cart is empty</h2>
        <Button onClick={() => router.push('/services')}>Browse Services</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className="md:col-span-7">
        <form onSubmit={handleSubmit} className="space-y-8">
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
                <input id="name" name="name" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
                <input id="email" name="email" type="email" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="john@example.com" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
              <input id="phone" name="phone" type="tel" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="+91 98765 43210" />
            </div>

            {hasNumerology && (
              <div className="space-y-2">
                <label htmlFor="dob" className="text-sm font-medium">Date of Birth (Required for Numerology) *</label>
                <input id="dob" name="dob" type="date" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
              </div>
            )}
          </div>

          {hasPhysicalProducts && (
            <div className="space-y-4 pt-4 border-t border-border/50">
              <h3 className="text-xl font-heading font-semibold">Shipping Address</h3>
              
              <div className="space-y-2">
                <label htmlFor="addressLine1" className="text-sm font-medium">Address Line 1 *</label>
                <input id="addressLine1" name="addressLine1" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="Flat / House No. / Building" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="addressLine2" className="text-sm font-medium">Address Line 2 (Optional)</label>
                <input id="addressLine2" name="addressLine2" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="Area / Street" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="city" className="text-sm font-medium">City *</label>
                  <input id="city" name="city" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="state" className="text-sm font-medium">State *</label>
                  <input id="state" name="state" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="postalCode" className="text-sm font-medium">PIN Code *</label>
                  <input id="postalCode" name="postalCode" required className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="country" className="text-sm font-medium">Country *</label>
                  <input id="country" name="country" required defaultValue="India" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2 pt-4 border-t border-border/50">
            <label htmlFor="notes" className="text-sm font-medium">Order Notes</label>
            <textarea id="notes" name="notes" className="flex min-h-[80px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm" placeholder="Any special instructions..." />
          </div>

          <div className="space-y-3 pt-4 border-t border-border/50">
            <label className="text-sm font-medium">Payment Method</label>
            <div className="border border-border rounded-md p-4 flex items-center justify-between bg-muted/20">
              <div className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full border-4 border-primary bg-background"></div>
                <span className="font-medium text-sm">Cash on Delivery (COD) / Pay Later</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Button type="submit" size="lg" className="w-full h-14 text-lg bg-[#292724] text-white hover:bg-[#1a1917]" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
              Complete Order (Pay Later)
            </Button>
          </div>
        </form>
      </div>
      
      <div className="md:col-span-5">
        <div className="rounded-xl border border-border/50 bg-card p-6 sticky top-24">
          <h3 className="font-heading font-semibold text-lg mb-4">Order Summary</h3>
          
          <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2">
            {items.map(item => (
              <div key={item.cartItemId} className="flex justify-between pb-4 border-b border-border/50">
                <div className="pr-4">
                  <p className="font-medium text-sm line-clamp-2">{item.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.variantName}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  {item.dateString && (
                    <p className="text-xs text-primary mt-1">{item.dateString}</p>
                  )}
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-semibold text-sm">₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between font-bold text-lg pt-4">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

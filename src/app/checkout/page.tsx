import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export default function CheckoutPage() {
  return (
    <div className="container max-w-4xl py-12 px-4 md:px-8">
      <h1 className="text-3xl font-heading font-bold mb-8">Checkout</h1>
      <CheckoutClient />
    </div>
  );
}

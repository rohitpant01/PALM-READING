"use client";

import { useCartStore } from "@/lib/store/cartStore";
import { Button } from "@/components/ui/button";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
  };
  variant: {
    id: string;
    current_price: number;
    compare_at_price?: number;
  };
  imageUrl: string;
}

export function AddToCartButton({ product, variant, imageUrl }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem({
      type: "product",
      itemId: product.id,
      variantId: variant.id,
      name: product.name,
      variantName: "Standard Size", // Assuming default variant name
      price: variant.current_price,
      compareAtPrice: variant.compare_at_price,
      quantity: 1,
      image: imageUrl,
    });
  };

  return (
    <Button 
      onClick={handleAdd}
      size="lg" 
      className="rounded-full h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 text-lg shadow-[0_0_40px_rgba(var(--primary),0.3)]"
    >
      Acquire Crystal
    </Button>
  );
}

"use client";

import { useCartStore } from "@/lib/store/cartStore";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

export function CartIcon() {
  const { getTotals, toggleCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="relative p-2 text-foreground/80 hover:text-primary transition-colors">
        <ShoppingBag className="w-5 h-5" />
      </button>
    );
  }

  const { itemsCount } = getTotals();

  return (
    <button 
      onClick={toggleCart}
      className="relative p-2 text-foreground/80 hover:text-primary transition-colors"
    >
      <ShoppingBag className="w-5 h-5" />
      {itemsCount > 0 && (
        <span className="absolute top-0 right-0 w-4 h-4 bg-[#C7A968] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
          {itemsCount}
        </span>
      )}
    </button>
  );
}

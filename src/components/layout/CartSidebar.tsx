"use client";

import { useCartStore } from "@/lib/store/cartStore";
import { X, Trash2, ShoppingBag, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, getTotals } = useCartStore();
  const { subtotal, itemsCount } = getTotals();

  // Handle Hydration issue by only rendering when mounted (since Zustand uses localStorage)
  import("react").then((React) => {
    // This is handled by a standard isMounted check if needed, but since it's an overlay it usually mounts fine.
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#FAFAF8] shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#E5DFD3]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#292621]" />
                <h2 className="font-serif text-2xl text-[#292621]">Your Cart</h2>
                <span className="bg-[#C7A968] text-white text-xs font-medium px-2 py-0.5 rounded-full">
                  {itemsCount}
                </span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-[#E5DFD3] rounded-full transition-colors text-[#5C5144]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-60">
                  <ShoppingBag className="w-16 h-16 text-[#A89F91]" />
                  <p className="text-[#5C5144] font-medium text-lg">Your cart is empty.</p>
                  <p className="text-[#A89F91] text-sm">Discover our spiritual services and crystals.</p>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="mt-4 px-6 py-2 border border-[#C7A968] text-[#8A7342] rounded-full hover:bg-[#C7A968] hover:text-white transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.cartItemId} className="flex gap-4 p-4 bg-white border border-[#E5DFD3] rounded-2xl shadow-sm relative group">
                    <button 
                      onClick={() => removeItem(item.cartItemId)}
                      className="absolute -top-2 -right-2 p-1.5 bg-white border border-[#E5DFD3] rounded-full text-red-400 hover:text-red-600 hover:border-red-200 transition-colors opacity-0 group-hover:opacity-100 shadow-sm"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    
                    {/* Placeholder image if none provided */}
                    <div className="w-20 h-20 bg-[#F8F5EE] rounded-xl flex-shrink-0 flex items-center justify-center border border-[#E5DFD3]">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <ShoppingBag className="w-6 h-6 text-[#D4C5A9]" />
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-[#292621] line-clamp-1 pr-4">{item.name}</h3>
                        </div>
                        <p className="text-sm text-[#8A7342] mt-0.5">{item.variantName}</p>
                        {item.dateString && (
                          <p className="text-xs text-[#A89F91] mt-1">{item.dateString}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3 bg-[#F8F5EE] border border-[#E5DFD3] rounded-full px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-0.5 text-[#5C5144] hover:text-[#292621]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-0.5 text-[#5C5144] hover:text-[#292621]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-semibold text-[#292621]">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#E5DFD3] space-y-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-[#5C5144]">Subtotal</span>
                  <span className="font-serif font-semibold text-2xl text-[#292621]">₹{subtotal}</span>
                </div>
                <p className="text-xs text-[#A89F91] text-center">Shipping & taxes calculated at checkout.</p>
                <Link 
                  href="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center py-4 bg-[#292621] text-[#FFFCF6] rounded-xl text-sm font-medium tracking-[0.1em] uppercase hover:bg-[#C7A968] transition-colors"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useCartStore } from "@/lib/cart-store";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export function CartDrawer() {
  const { isOpen, toggleCart, items, updateQuantity, removeItem } = useCartStore();

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <Sheet open={isOpen} onOpenChange={toggleCart}>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-[#F7F3EE] border-l border-[#EADDCD]">
        <SheetHeader>
          <SheetTitle className="font-heading text-xl">Your Cart</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto py-6" data-lenis-prevent>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EADDCD] flex items-center justify-center">
                <span className="text-2xl">🛒</span>
              </div>
              <p className="text-[#7C8265]">Your cart is currently empty.</p>
              <Button 
                onClick={toggleCart} 
                className="bg-[#241F1B] text-[#F7F3EE] hover:bg-[#B5652D]"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div 
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex gap-4 border-b border-[#EADDCD] pb-6 overflow-hidden"
                  >
                    <div className="relative w-24 h-24 rounded-md overflow-hidden bg-white shrink-0">
                      <Image 
                        src={item.product.image} 
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-medium">{item.product.name}</h4>
                          <button 
                            onClick={() => removeItem(item.product.id)}
                            className="text-[#7C8265] hover:text-[#ff4a4a] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {item.product.color && <p className="text-xs text-[#7C8265] mt-1">{item.product.color}</p>}
                        <p className="font-medium mt-1">${item.product.price.toLocaleString()}</p>
                      </div>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center border border-[#EADDCD] rounded-md px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                            className="text-[#7C8265] hover:text-[#241F1B]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="text-[#7C8265] hover:text-[#241F1B]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#EADDCD] pt-6 space-y-4">
            <div className="flex justify-between items-center font-medium text-lg">
              <span>Subtotal</span>
              <span>${total.toLocaleString()}</span>
            </div>
            <p className="text-xs text-[#7C8265]">Shipping and taxes calculated at checkout.</p>
            <Button className="w-full h-14 bg-[#241F1B] text-[#F7F3EE] hover:bg-[#B5652D] rounded-none font-medium tracking-wide">
              CHECKOUT
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

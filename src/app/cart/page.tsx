"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/dummy-data";

export default function CartPage() {
  // Use some dummy items for the cart
  const [cartItems, setCartItems] = useState([
    { ...products[0], quantity: 1 },
    { ...products[2], quantity: 2 },
    { ...products[4], quantity: 1 },
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(items => 
      items.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = subtotal > 2000 ? 500 : 0;
  const delivery = subtotal > 999 ? 0 : 99;
  const total = subtotal - discount + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-md mx-auto space-y-6">
          <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <Trash2 className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="font-heading text-3xl font-bold">Your cart is empty</h1>
          <p className="text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
          <Link href="/shop" className={buttonVariants({ size: "lg", className: "rounded-full mt-4" })}>
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b text-sm font-medium text-muted-foreground mb-6">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Total</div>
          </div>

          <div className="space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-start sm:items-center py-4 border-b">
                {/* Product Info */}
                <div className="col-span-6 flex gap-4 w-full">
                  <Link href={`/shop/${item.id}`} className="shrink-0">
                    <div className="relative h-24 w-24 sm:h-20 sm:w-20 rounded-xl overflow-hidden border">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="100px" />
                    </div>
                  </Link>
                  <div className="flex flex-col justify-center flex-1">
                    <Link href={`/shop/${item.id}`} className="font-semibold line-clamp-1 hover:text-primary transition-colors">
                      {item.name}
                    </Link>
                    <p className="text-sm text-muted-foreground mb-2">{item.category}</p>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-sm text-destructive hover:underline self-start flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>

                {/* Mobile: Price, Qty, Total row */}
                <div className="flex items-center justify-between w-full sm:hidden mt-2">
                  <span className="font-medium">₹{item.price}</span>
                  <div className="flex items-center border rounded-md h-8 w-24">
                    <button className="flex-1 h-full flex items-center justify-center hover:bg-muted" onClick={() => updateQuantity(item.id, -1)}><Minus className="h-3 w-3" /></button>
                    <span className="flex-1 text-center text-sm font-medium">{item.quantity}</span>
                    <button className="flex-1 h-full flex items-center justify-center hover:bg-muted" onClick={() => updateQuantity(item.id, 1)}><Plus className="h-3 w-3" /></button>
                  </div>
                  <span className="font-bold">₹{item.price * item.quantity}</span>
                </div>

                {/* Desktop: Price, Qty, Total */}
                <div className="col-span-2 text-center hidden sm:block font-medium">₹{item.price}</div>
                <div className="col-span-2 flex justify-center hidden sm:flex">
                  <div className="flex items-center border rounded-md h-9 w-24">
                    <button className="flex-1 h-full flex items-center justify-center hover:bg-muted" onClick={() => updateQuantity(item.id, -1)}><Minus className="h-3 w-3" /></button>
                    <span className="flex-1 text-center text-sm font-medium">{item.quantity}</span>
                    <button className="flex-1 h-full flex items-center justify-center hover:bg-muted" onClick={() => updateQuantity(item.id, 1)}><Plus className="h-3 w-3" /></button>
                  </div>
                </div>
                <div className="col-span-2 text-right hidden sm:block font-bold">₹{item.price * item.quantity}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[380px] shrink-0">
          <div className="bg-muted/30 rounded-2xl p-6 border sticky top-24">
            <h2 className="font-heading text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({cartItems.length} items)</span>
                <span className="font-medium">₹{subtotal}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span className="font-medium">-₹{discount}</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery</span>
                <span className="font-medium">{delivery === 0 ? <span className="text-emerald-600">Free</span> : `₹${delivery}`}</span>
              </div>
            </div>
            
            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between items-end">
                <span className="font-semibold text-lg">Total</span>
                <span className="font-bold text-2xl">₹{total}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-right">Inclusive of all taxes</p>
            </div>
            
            <div className="mb-6 space-y-3">
              <div className="flex gap-2">
                <Input placeholder="Promo code" className="bg-background" />
                <Button variant="secondary">Apply</Button>
              </div>
            </div>
            
            <Link href="/checkout" className={buttonVariants({ size: "lg", className: "w-full rounded-xl gap-2" })}>
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Link>
            
            <div className="mt-4 flex justify-center gap-4 text-muted-foreground">
              {/* Payment icons dummy */}
              <div className="h-8 w-12 bg-muted rounded border flex items-center justify-center text-[10px]">VISA</div>
              <div className="h-8 w-12 bg-muted rounded border flex items-center justify-center text-[10px]">MC</div>
              <div className="h-8 w-12 bg-muted rounded border flex items-center justify-center text-[10px]">UPI</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

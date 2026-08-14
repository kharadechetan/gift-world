"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Package } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";

export default function OrderConfirmationPage() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Show confetti slightly after mount for better effect
    const timer = setTimeout(() => {
      setShowConfetti(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl text-center relative">
      {/* Confetti Explosion */}
      <div className="absolute inset-0 pointer-events-none flex justify-center z-50">
        {showConfetti && (
          <Confetti
            ref={null}
            className="w-full h-full"
            options={{
              get angle() { return Math.random() * 360 },
              spread: 360,
              startVelocity: 45,
              particleCount: 150,
              colors: ["#FF6B81", "#F5A623", "#4ADE80", "#60A5FA", "#A78BFA"]
            }}
          />
        )}
      </div>

      <div className="bg-muted/30 border rounded-3xl p-8 md:p-12 shadow-sm animate-in zoom-in-95 duration-500">
        <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        
        <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Thank you for shopping with Gift World. Your order has been successfully placed.
        </p>
        
        <div className="bg-background rounded-2xl p-6 border text-left mb-8 max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b">
            <Package className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">Order Details</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order ID:</span>
              <span className="font-medium">#GW-{Math.floor(100000 + Math.random() * 900000)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date:</span>
              <span className="font-medium">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount:</span>
              <span className="font-bold text-base text-primary">₹2,597</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Method:</span>
              <span className="font-medium">Credit Card</span>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl p-4 text-primary font-medium inline-block mb-10">
          Estimated Delivery: {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/account/orders" className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full px-8" })}>Track Order</Link>
          <Link href="/" className={buttonVariants({ size: "lg", className: "rounded-full px-8 gap-2" })}>Continue Shopping <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}

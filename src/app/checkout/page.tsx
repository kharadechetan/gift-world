"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, CreditCard, Wallet, Banknote } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CheckoutPage() {
  const [step, setStep] = useState(2); // 1: Cart, 2: Address, 3: Payment
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
      {/* Checkout Steps */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <span className="font-medium hidden sm:block">Cart</span>
          </div>
          <div className="w-10 sm:w-20 h-[2px] bg-primary mx-2 sm:mx-4"></div>
          
          <div className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {step > 2 ? <CheckCircle2 className="h-5 w-5" /> : "2"}
            </div>
            <span className={`font-medium hidden sm:block ${step >= 2 ? "text-foreground" : "text-muted-foreground"}`}>Delivery</span>
          </div>
          <div className={`w-10 sm:w-20 h-[2px] mx-2 sm:mx-4 ${step >= 3 ? "bg-primary" : "bg-muted"}`}></div>
          
          <div className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              3
            </div>
            <span className={`font-medium hidden sm:block ${step >= 3 ? "text-foreground" : "text-muted-foreground"}`}>Payment</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Column - Forms */}
        <div className="flex-1">
          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <h2 className="font-heading text-2xl font-bold mb-6">Delivery Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input placeholder="Doe" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input type="tel" placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Street Address</label>
                    <Input placeholder="123 Gifting Lane, Apt 4B" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">City</label>
                    <Input placeholder="Mumbai" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">PIN Code</label>
                    <Input placeholder="400001" />
                  </div>
                </div>
                
                <Button size="lg" className="w-full sm:w-auto px-10 rounded-xl" onClick={() => setStep(3)}>
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <h2 className="font-heading text-2xl font-bold mb-6">Payment Method</h2>
                
                <div className="space-y-4 mb-8">
                  <label 
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <div className="h-5 w-5 rounded-full border border-primary flex items-center justify-center shrink-0">
                      {paymentMethod === 'card' && <div className="h-3 w-3 rounded-full bg-primary" />}
                    </div>
                    <CreditCard className="h-6 w-6 text-muted-foreground" />
                    <div className="flex-1">
                      <h4 className="font-medium">Credit / Debit Card</h4>
                      <p className="text-sm text-muted-foreground">Pay securely with your card</p>
                    </div>
                  </label>

                  {paymentMethod === 'card' && (
                    <div className="p-4 border rounded-xl bg-muted/20 space-y-4 ml-9">
                      <Input placeholder="Card Number" />
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="MM/YY" />
                        <Input placeholder="CVV" />
                      </div>
                      <Input placeholder="Name on Card" />
                    </div>
                  )}

                  <label 
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                    onClick={() => setPaymentMethod('upi')}
                  >
                    <div className="h-5 w-5 rounded-full border border-primary flex items-center justify-center shrink-0">
                      {paymentMethod === 'upi' && <div className="h-3 w-3 rounded-full bg-primary" />}
                    </div>
                    <Wallet className="h-6 w-6 text-muted-foreground" />
                    <div className="flex-1">
                      <h4 className="font-medium">UPI / QR Code</h4>
                      <p className="text-sm text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                    </div>
                  </label>

                  <label 
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                    onClick={() => setPaymentMethod('cod')}
                  >
                    <div className="h-5 w-5 rounded-full border border-primary flex items-center justify-center shrink-0">
                      {paymentMethod === 'cod' && <div className="h-3 w-3 rounded-full bg-primary" />}
                    </div>
                    <Banknote className="h-6 w-6 text-muted-foreground" />
                    <div className="flex-1">
                      <h4 className="font-medium">Cash on Delivery</h4>
                      <p className="text-sm text-muted-foreground">Pay when you receive the order</p>
                    </div>
                  </label>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" size="lg" className="rounded-xl" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Link href="/order-confirmation" className={buttonVariants({ size: "lg", className: "flex-1 rounded-xl" })}>Place Order</Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Order Summary */}
        <div className="w-full lg:w-[400px] shrink-0">
          <div className="bg-muted/30 rounded-2xl p-6 border sticky top-24">
            <h3 className="font-heading font-bold text-lg mb-4">In your cart (3 items)</h3>
            
            {/* Dummy mini items */}
            <div className="space-y-4 mb-6">
              <div className="flex gap-3">
                <div className="h-16 w-16 bg-muted rounded-md border shrink-0"></div>
                <div>
                  <p className="font-medium text-sm line-clamp-1">Scented Candle Set</p>
                  <p className="text-xs text-muted-foreground">Qty: 1</p>
                  <p className="text-sm font-semibold mt-1">₹499</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-16 w-16 bg-muted rounded-md border shrink-0"></div>
                <div>
                  <p className="font-medium text-sm line-clamp-1">Luxury Chocolate Hamper</p>
                  <p className="text-xs text-muted-foreground">Qty: 2</p>
                  <p className="text-sm font-semibold mt-1">₹2598</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-4 space-y-3 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹3097</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Discount</span>
                <span className="font-medium">-₹500</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery</span>
                <span className="font-medium text-emerald-600">Free</span>
              </div>
            </div>
            
            <div className="border-t pt-4 flex justify-between items-end">
              <span className="font-semibold text-lg">Total</span>
              <span className="font-bold text-2xl text-primary">₹2597</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

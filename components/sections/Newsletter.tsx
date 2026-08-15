"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("submitting");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      
      // Reset after 3 seconds
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }, 1000);
  };

  return (
    <section className="py-32 px-6 md:px-12 bg-[#241F1B] text-[#F7F3EE] flex justify-center text-center">
      <div className="max-w-2xl w-full">
        <RevealOnScroll>
          <h2 className="font-heading text-4xl md:text-5xl mb-6">Join our journal</h2>
          <p className="text-[#F7F3EE]/70 text-lg mb-12 max-w-md mx-auto">
            Sign up to receive design inspiration, early access to new collections, and exclusive editorial content.
          </p>

          <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
            <div className={`
              flex items-center border-b-2 transition-colors duration-300 pb-2
              ${isFocused ? "border-[#B5652D]" : "border-[#F7F3EE]/30"}
              ${status === "success" ? "border-green-500" : ""}
            `}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                disabled={status !== "idle"}
                className="bg-transparent border-none outline-none w-full text-lg placeholder:text-[#F7F3EE]/30 focus:ring-0 disabled:opacity-50"
                required
              />
              <button
                type="submit"
                disabled={status !== "idle" || !email}
                className="ml-4 p-2 text-[#F7F3EE] hover:text-[#B5652D] transition-colors disabled:opacity-50"
                aria-label="Subscribe"
              >
                {status === "submitting" ? (
                  <div className="w-6 h-6 border-2 border-[#F7F3EE]/30 border-t-[#F7F3EE] rounded-full animate-spin" />
                ) : status === "success" ? (
                  <Check className="w-6 h-6 text-green-500" />
                ) : (
                  <ArrowRight className="w-6 h-6" />
                )}
              </button>
            </div>
            
            {status === "success" && (
              <p className="absolute left-0 -bottom-8 text-sm text-green-500 font-medium">
                Thank you for subscribing.
              </p>
            )}
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { toggleCart, items } = useCartStore();

  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 py-4 md:px-12 md:py-6 flex items-center justify-between",
        isScrolled
          ? "bg-[#F7F3EE]/80 backdrop-blur-md border-b border-[#EADDCD]"
          : "bg-transparent"
      )}
    >
      <div className="flex-1 flex items-center gap-4">
        <button className="md:hidden" aria-label="Menu">
          <Menu className="w-5 h-5" />
        </button>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/shop" className="text-sm font-medium hover:text-[#B5652D] transition-colors">
            Shop
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-[#B5652D] transition-colors">
            Our Story
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-[#B5652D] transition-colors">
            Showrooms
          </Link>
        </nav>
      </div>

      <div className="flex-1 flex justify-center">
        <Link href="/" className="font-heading text-2xl tracking-widest font-semibold uppercase">
          NOVA & OAK
        </Link>
      </div>

      <div className="flex-1 flex justify-end items-center gap-4 md:gap-6">
        <button aria-label="Search">
          <Search className="w-5 h-5 hover:text-[#B5652D] transition-colors" />
        </button>
        <button aria-label="Cart" onClick={toggleCart} className="relative">
          <ShoppingBag className="w-5 h-5 hover:text-[#B5652D] transition-colors" />
          {cartItemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#B5652D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

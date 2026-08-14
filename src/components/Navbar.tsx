"use client";

import Link from "next/link";
import { ShoppingCart, Search, User, Gift, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Gift className="h-6 w-6 text-primary" />
          <span className="font-heading font-bold text-xl tracking-tight text-primary">GIFT WORLD</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <Link href="/shop" className="text-sm font-medium hover:text-primary transition-colors">Shop</Link>
          <Link href="/categories" className="text-sm font-medium hover:text-primary transition-colors">Categories</Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
        </div>

        {/* Search, Cart, Sign In */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search gifts..." className="pl-9 h-9 rounded-full bg-muted/50" />
          </div>
          
          <Link href="/cart" className={buttonVariants({ variant: "ghost", size: "icon", className: "relative" })}>
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
              3
            </span>
            <span className="sr-only">Cart</span>
          </Link>
          
          <div className="hidden sm:flex">
            <Button variant="outline" size="sm" className="rounded-full gap-2">
              <User className="h-4 w-4" />
              Sign In
            </Button>
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t p-4 flex flex-col gap-4 bg-background">
          <Input type="search" placeholder="Search gifts..." className="w-full rounded-full bg-muted/50" />
          <Link href="/" className="text-sm font-medium py-2 border-b">Home</Link>
          <Link href="/shop" className="text-sm font-medium py-2 border-b">Shop</Link>
          <Link href="/categories" className="text-sm font-medium py-2 border-b">Categories</Link>
          <Link href="/about" className="text-sm font-medium py-2 border-b">About</Link>
          <Link href="/contact" className="text-sm font-medium py-2 border-b">Contact</Link>
          <Button className="w-full rounded-full mt-2">Sign In</Button>
        </div>
      )}
    </nav>
  );
}

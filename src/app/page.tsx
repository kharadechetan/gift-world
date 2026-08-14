"use client";

import Link from "next/link";
import { ArrowRight, Truck, RefreshCcw, Gift, HeadphonesIcon } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { Marquee } from "@/components/ui/marquee";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { products, categories, testimonials } from "@/lib/dummy-data";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { TestimonialCard } from "@/components/TestimonialCard";

const features = [
  {
    name: "Free Delivery",
    description: "Enjoy free standard delivery on all orders above ₹999 across India.",
    Icon: Truck,
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: <div className="absolute inset-0 bg-primary/5 transition-colors group-hover:bg-primary/10" />,
  },
  {
    name: "Easy Returns",
    description: "Not satisfied? Return your gifts within 15 days with no questions asked.",
    Icon: RefreshCcw,
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: <div className="absolute inset-0 bg-secondary/5 transition-colors group-hover:bg-secondary/10" />,
  },
  {
    name: "Premium Gift Wrapping",
    description: "Make it special with our premium personalized gift wrapping service.",
    Icon: Gift,
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: <div className="absolute inset-0 bg-accent/5 transition-colors group-hover:bg-accent/10" />,
  },
  {
    name: "24/7 Support",
    description: "Our gifting experts are here to help you choose the perfect present anytime.",
    Icon: HeadphonesIcon,
    href: "#",
    cta: "Learn more",
    className: "col-span-3",
    background: <div className="absolute inset-0 bg-muted/50 transition-colors group-hover:bg-muted" />,
  },
];

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40 flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <AnimatedGradientText className="mb-6 rounded-full px-6 py-2 text-sm font-medium">
          🎉 <hr className="mx-2 h-4 w-px shrink-0 bg-gray-300" /> Welcome to the new Gift World!
        </AnimatedGradientText>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl text-balance">
          Find the perfect gift for <span className="text-primary">every moment</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 text-balance">
          Curated collections of premium gifts, personalized hampers, and meaningful experiences to celebrate life's special occasions.
        </p>

        <Link href="/shop">
          <ShimmerButton className="shadow-2xl">
            <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg flex items-center gap-2">
              Shop Now <ArrowRight className="h-5 w-5" />
            </span>
          </ShimmerButton>
        </Link>
      </section>

      {/* Categories Marquee */}
      <section className="py-10 bg-muted/30">
        <div className="mb-8 text-center px-4">
          <h2 className="font-heading text-3xl font-bold mb-3">Shop by Category</h2>
          <p className="text-muted-foreground">Explore our wide range of gifting categories</p>
        </div>
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:40s]">
            {categories.map((category) => (
              <div key={category.id} className="mx-2 w-64">
                <CategoryCard {...category} />
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Featured Gifts</h2>
            <p className="text-muted-foreground">Handpicked selections loved by our customers</p>
          </div>
          <Link href="/shop" className={buttonVariants({ variant: "outline", className: "hidden sm:flex rounded-full" })}>
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} {...product} priority={index < 4} />
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Link href="/shop" className={buttonVariants({ variant: "outline", className: "rounded-full w-full" })}>
            View All Products
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Why Choose Gift World</h2>
          <p className="text-muted-foreground">We make gifting effortless and memorable</p>
        </div>
        <BentoGrid className="max-w-4xl mx-auto">
          {features.map((feature, idx) => (
            <BentoCard key={idx} {...feature} />
          ))}
        </BentoGrid>
      </section>

      {/* Testimonials */}
      <section className="py-16 overflow-hidden">
        <div className="text-center mb-12 px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Loved by Thousands</h2>
          <p className="text-muted-foreground">See what our happy customers have to say</p>
        </div>
        <div className="relative flex w-full flex-col items-center justify-center">
          <Marquee pauseOnHover className="[--duration:30s]">
            {testimonials.slice(0, Math.ceil(testimonials.length / 2)).map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:30s] mt-6">
            {testimonials.slice(Math.ceil(testimonials.length / 2)).map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4">
        <div className="bg-primary/5 rounded-3xl p-10 md:p-16 flex flex-col items-center text-center border border-primary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Gift className="w-48 h-48 text-primary transform rotate-12" />
          </div>
          
          <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400 mb-6 font-medium text-primary">
            <span>✨ Get 10% off your first order</span>
          </AnimatedShinyText>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 z-10">Subscribe to our newsletter</h2>
          <p className="text-muted-foreground max-w-xl mb-8 z-10">
            Join our community to receive exclusive offers, gifting ideas, and early access to new collections.
          </p>
          
          <form className="flex w-full max-w-md gap-3 z-10" onSubmit={(e) => e.preventDefault()}>
            <Input type="email" placeholder="Enter your email address" className="rounded-full bg-background h-12" />
            <Button className="rounded-full h-12 px-8">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
}

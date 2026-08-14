"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, use } from "react";
import { Star, Truck, ShieldCheck, Heart, Share2, Plus, Minus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { products, reviews } from "@/lib/dummy-data";
import { ProductCard } from "@/components/ProductCard";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  // For demo, just find first product or fallback
  const product = products.find(p => p.id === unwrappedParams.id) || products[0];
  
  // Dummy images for gallery
  const gallery = [
    product.image,
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
    "/images/locket_gift_1786723916550.jpg",
  ];

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 6);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex text-sm text-muted-foreground mb-8">
        <ol className="flex items-center space-x-2">
          <li><Link href="/" className="hover:text-primary">Home</Link></li>
          <li><span>/</span></li>
          <li><Link href="/shop" className="hover:text-primary">Shop</Link></li>
          <li><span>/</span></li>
          <li><span className="text-foreground font-medium">{product.name}</span></li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border">
            <Image
              src={gallery[activeImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {gallery.map((img, idx) => (
              <button 
                key={idx}
                className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent hover:border-primary/50'}`}
                onClick={() => setActiveImage(idx)}
              >
                <Image src={img} alt={`Thumbnail ${idx+1}`} fill className="object-cover" sizes="25vw" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-primary font-medium">{product.category}</p>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-full"><Heart className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="rounded-full"><Share2 className="h-5 w-5" /></Button>
            </div>
          </div>
          
          <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-accent text-accent" />
              <span className="font-bold">{product.rating}</span>
            </div>
            <span className="text-muted-foreground text-sm">({product.reviewCount} reviews)</span>
          </div>
          
          <div className="flex items-end gap-3 mb-6 pb-6 border-b">
            <span className="text-4xl font-bold">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-muted-foreground line-through mb-1">₹{product.originalPrice}</span>
                <span className="text-sm font-bold text-destructive bg-destructive/10 px-2 py-1 rounded-md mb-1.5">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </span>
              </>
            )}
          </div>
          
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>
          
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="space-y-3">
              <label className="text-sm font-medium">Quantity</label>
              <div className="flex items-center border rounded-lg h-12 w-32">
                <button 
                  className="flex-1 flex items-center justify-center hover:bg-muted transition-colors rounded-l-lg"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button 
                  className="flex-1 flex items-center justify-center hover:bg-muted transition-colors rounded-r-lg"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 w-full grid grid-cols-2 gap-3 h-12">
              <Button variant="outline" className="h-full rounded-xl w-full border-2 border-primary/20 hover:bg-primary/5 text-primary">
                Add to Cart
              </Button>
              <RainbowButton className="h-full w-full rounded-xl" onClick={() => window.location.href='/cart'}>
                Buy Now
              </RainbowButton>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-6 border-t mt-auto">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Free Delivery</p>
                <p className="text-xs text-muted-foreground">On orders over ₹999</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Secure Payment</p>
                <p className="text-xs text-muted-foreground">100% secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-20">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full flex justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8">
            <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 font-medium text-base">Description</TabsTrigger>
            <TabsTrigger value="specifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 font-medium text-base">Specifications</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 font-medium text-base">Reviews ({product.reviewCount})</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="pt-4 animate-in fade-in-50 duration-500">
            <div className="prose max-w-3xl">
              <h3 className="text-xl font-heading font-semibold mb-4">About this product</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{product.description}</p>
              <p className="text-muted-foreground leading-relaxed">
                Our products are carefully selected and crafted with the utmost attention to detail. 
                Whether you are buying for a loved one or treating yourself, we ensure that every 
                purchase brings a smile. The perfect combination of aesthetics and functionality.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="specifications" className="pt-4 animate-in fade-in-50 duration-500">
            <div className="max-w-2xl">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b"><td className="py-3 font-medium w-1/3">Brand</td><td className="py-3 text-muted-foreground">Gift World Originals</td></tr>
                  <tr className="border-b"><td className="py-3 font-medium w-1/3">Category</td><td className="py-3 text-muted-foreground">{product.category}</td></tr>
                  <tr className="border-b"><td className="py-3 font-medium w-1/3">Weight</td><td className="py-3 text-muted-foreground">450g (approx.)</td></tr>
                  <tr className="border-b"><td className="py-3 font-medium w-1/3">Packaging</td><td className="py-3 text-muted-foreground">Premium Gift Box</td></tr>
                  <tr className="border-b"><td className="py-3 font-medium w-1/3">Country of Origin</td><td className="py-3 text-muted-foreground">India</td></tr>
                </tbody>
              </table>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="pt-4 animate-in fade-in-50 duration-500">
            <div className="space-y-6 max-w-3xl">
              {reviews.map((review) => (
                <div key={review.id} className="flex gap-4 pb-6 border-b">
                  <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary shrink-0">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{review.user}</h4>
                      <span className="text-xs text-muted-foreground">• 2 weeks ago</span>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="mt-4">Write a Review</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* You May Also Like */}
      <div>
        <h2 className="font-heading text-2xl font-bold mb-6">You May Also Like</h2>
        <div className="flex overflow-x-auto gap-6 pb-4 snap-x">
          {relatedProducts.map((p) => (
            <div key={p.id} className="min-w-[280px] sm:min-w-[300px] snap-start">
              <ProductCard {...p} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

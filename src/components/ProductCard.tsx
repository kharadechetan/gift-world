import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  priority?: boolean;
}

export function ProductCard({ id, name, category, price, originalPrice, image, rating, priority }: ProductCardProps) {
  return (
    <Link href={`/shop/${id}`}>
      <MagicCard className="group relative overflow-hidden rounded-2xl border bg-card p-0 transition-all hover:shadow-lg h-full flex flex-col" gradientColor="#FF6B8120">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={image}
            alt={name}
            fill
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {originalPrice && originalPrice > price && (
            <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full z-10">
              {Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF
            </div>
          )}
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-center gap-1 mb-1">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            <span className="text-xs text-muted-foreground">{rating}</span>
          </div>
          
          <h3 className="font-heading font-semibold text-lg line-clamp-1 mb-1 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-xs text-muted-foreground mb-3">{category}</p>
          
          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">₹{price}</span>
              {originalPrice && (
                <span className="text-sm text-muted-foreground line-through">₹{originalPrice}</span>
              )}
            </div>
            
            <Button size="icon" variant="secondary" className="rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </MagicCard>
    </Link>
  );
}

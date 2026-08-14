import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  quote: string;
}

export function TestimonialCard({ name, avatar, rating, quote }: TestimonialCardProps) {
  return (
    <Card className="w-80 h-full mx-3 bg-card border shadow-sm rounded-2xl overflow-hidden shrink-0">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "fill-muted text-muted"}`}
            />
          ))}
        </div>
        <p className="text-muted-foreground italic mb-6 flex-grow">"{quote}"</p>
        <div className="flex items-center gap-4 mt-auto">
          <div className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-primary/20">
            <Image
              src={avatar}
              alt={name}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div>
            <h4 className="font-heading font-semibold text-sm">{name}</h4>
            <p className="text-xs text-muted-foreground">Verified Buyer</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

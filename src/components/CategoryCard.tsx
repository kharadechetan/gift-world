import Image from "next/image";
import Link from "next/link";
import { MagicCard } from "@/components/ui/magic-card";

interface CategoryCardProps {
  name: string;
  image: string;
  items: number;
}

export function CategoryCard({ name, image, items }: CategoryCardProps) {
  return (
    <Link href="/categories">
      <MagicCard className="group relative overflow-hidden rounded-2xl border-none p-0 cursor-pointer h-48 sm:h-64 flex" gradientColor="#F5A62340">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity group-hover:opacity-90" />
        
        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <h3 className="font-heading font-bold text-2xl text-white mb-1 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-white/80 text-sm font-medium">{items} Products</p>
        </div>
      </MagicCard>
    </Link>
  );
}

import { fetchFurniturePhotos } from "@/lib/pexels";
import { HeroSection } from "@/components/sections/HeroSection";
import { Marquee } from "@/components/animations/Marquee";
import { CategoryBento } from "@/components/sections/CategoryBento";
import { FeaturedCarousel } from "@/components/sections/FeaturedCarousel";
import { PinnedStory } from "@/components/sections/PinnedStory";
import { DarkShowroom } from "@/components/sections/DarkShowroom";
import { BestSellers } from "@/components/sections/BestSellers";
import { Testimonials } from "@/components/sections/Testimonials";
import { Newsletter } from "@/components/sections/Newsletter";
import { Preloader } from "@/components/animations/Preloader";

// Default images in case Pexels API key is not set
const DEFAULT_HERO_IMG = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop";
const DEFAULT_BENTO_IMGS = [
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop",
];

export default async function Home() {
  // Try fetching real images
  const heroPhotos = await fetchFurniturePhotos("luxury minimalist living room interior", 1);
  const heroImage = heroPhotos.length > 0 ? heroPhotos[0].src.large2x : DEFAULT_HERO_IMG;

  const categoryPhotos = await fetchFurniturePhotos("modern furniture", 4);
  const bentoImages = categoryPhotos.length >= 4 
    ? categoryPhotos.map(p => p.src.large2x) 
    : DEFAULT_BENTO_IMGS;

  const featuredPhotos = await fetchFurniturePhotos("designer chair sofa", 6);
  const featuredProducts = featuredPhotos.map((p, i) => ({
    id: `feat-${i}`,
    name: ["Odin Lounge Chair", "Aura Sofa", "Theo Coffee Table", "Nova Dining Chair", "Lumi Pendant", "Kori Sideboard"][i] || "Modern Piece",
    price: [1299, 3499, 899, 450, 299, 1599][i] || 999,
    image: p.src.large,
  }));

  const bestSellerPhotos = await fetchFurniturePhotos("modern bedroom dining outdoor", 4);
  const bestSellers = bestSellerPhotos.map((p, i) => ({
    id: `bs-${i}`,
    name: ["Astrid Bed Frame", "Cove Outdoor Lounge", "Milo Dining Table", "Neva Armchair"][i] || "Premium Item",
    price: [1899, 2199, 1499, 899][i] || 1299,
    image: p.src.large,
  }));

  return (
    <>
      <Preloader />
      
      <HeroSection imageSrc={heroImage} />
      
      <div className="py-6 border-y border-[#EADDCD] bg-[#F7F3EE]">
        <Marquee 
          text="OAK · WALNUT · BOUCLÉ · BRASS · LINEN · TRAVERTINE · " 
          speed={0.5} 
          className="text-lg tracking-widest font-medium text-[#7C8265]"
        />
      </div>

      <CategoryBento images={bentoImages} />
      
      <FeaturedCarousel products={featuredProducts.length > 0 ? featuredProducts : []} />
      
      <PinnedStory />
      
      <DarkShowroom />
      
      <BestSellers products={bestSellers.length > 0 ? bestSellers : []} />
      
      <Testimonials />
      
      <Newsletter />
    </>
  );
}

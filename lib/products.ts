export const PRODUCTS = [
  { id: "feat-0", name: "Odin Lounge Chair", category: "living", material: "walnut", price: 1299, image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop", description: "A masterclass in restraint. The Odin Lounge Chair combines traditional joinery with a modern silhouette. Its low profile and deep seat offer uncompromising comfort, while the solid walnut frame provides a sturdy, heirloom-quality foundation." },
  { id: "feat-1", name: "Aura Sofa", category: "living", material: "boucle", price: 3499, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop", description: "A beautiful, comfortable sofa for your living space." },
  { id: "bs-0", name: "Astrid Bed Frame", category: "bedroom", material: "oak", price: 1899, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop", description: "A minimalist oak bed frame that anchors your bedroom." },
  { id: "feat-3", name: "Nova Dining Chair", category: "dining", material: "oak", price: 450, image: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop", description: "A beautifully crafted dining chair." },
  { id: "feat-4", name: "Lumi Pendant", category: "lighting", material: "brass", price: 299, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=1200&auto=format&fit=crop", description: "A stunning brass pendant light to illuminate any space." },
  { id: "bs-1", name: "Cove Outdoor Lounge", category: "outdoor", material: "linen", price: 2199, image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1200&auto=format&fit=crop", description: "The perfect outdoor lounge for relaxing." },
  { id: "bs-2", name: "Milo Dining Table", category: "dining", material: "travertine", price: 1499, image: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=1200&auto=format&fit=crop", description: "A beautiful travertine dining table for entertaining guests." },
  { id: "feat-2", name: "Theo Coffee Table", category: "living", material: "walnut", price: 899, image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1200&auto=format&fit=crop", description: "A timeless walnut coffee table." },
];

export const getProductBySlug = (slug: string) => {
  return PRODUCTS.find((p) => p.id === slug) || PRODUCTS[0];
};
